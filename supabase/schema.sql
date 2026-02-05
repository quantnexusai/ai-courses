-- AI Courses — Supabase Schema
-- Run this in your Supabase SQL Editor after creating a project

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- PROFILES (extends auth.users)
-- ============================================
CREATE TABLE public.profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    email TEXT NOT NULL,
    first_name TEXT,
    last_name TEXT,
    full_name TEXT,
    avatar_url TEXT,
    role TEXT DEFAULT 'student' CHECK (role IN ('student', 'instructor', 'admin')),
    bio TEXT,
    expertise TEXT,
    social_links JSONB DEFAULT '{}',
    is_stripe_seller BOOLEAN DEFAULT FALSE,
    courses_purchased TEXT[] DEFAULT '{}',
    wishlist TEXT[] DEFAULT '{}'
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view profiles"
    ON public.profiles FOR SELECT
    USING (true);

CREATE POLICY "Users can update own profile"
    ON public.profiles FOR UPDATE
    USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
    ON public.profiles FOR INSERT
    WITH CHECK (auth.uid() = id);

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, email, first_name, last_name, full_name)
    VALUES (
        NEW.id,
        NEW.email,
        NEW.raw_user_meta_data->>'first_name',
        NEW.raw_user_meta_data->>'last_name',
        COALESCE(NEW.raw_user_meta_data->>'first_name', '') || ' ' || COALESCE(NEW.raw_user_meta_data->>'last_name', '')
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- CATEGORIES
-- ============================================
CREATE TABLE public.categories (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    icon TEXT,
    course_count INTEGER DEFAULT 0
);

ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view categories"
    ON public.categories FOR SELECT
    USING (true);

CREATE POLICY "Admins can manage categories"
    ON public.categories FOR ALL
    USING (
        EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
    );

-- ============================================
-- SUBCATEGORIES
-- ============================================
CREATE TABLE public.subcategories (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    name TEXT NOT NULL,
    slug TEXT NOT NULL,
    category_id UUID REFERENCES public.categories(id) ON DELETE CASCADE NOT NULL,
    course_count INTEGER DEFAULT 0
);

ALTER TABLE public.subcategories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view subcategories"
    ON public.subcategories FOR SELECT
    USING (true);

CREATE POLICY "Admins can manage subcategories"
    ON public.subcategories FOR ALL
    USING (
        EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
    );

CREATE INDEX idx_subcategories_category ON public.subcategories(category_id);

-- ============================================
-- COURSES
-- ============================================
CREATE TABLE public.courses (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    creator_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    name TEXT NOT NULL,
    headline TEXT,
    description TEXT,
    price NUMERIC(10, 2) DEFAULT 0,
    is_free BOOLEAN DEFAULT FALSE,
    category_id UUID REFERENCES public.categories(id),
    subcategory_id UUID REFERENCES public.subcategories(id),
    rating NUMERIC(2, 1) DEFAULT 0,
    review_count INTEGER DEFAULT 0,
    enrollment_count INTEGER DEFAULT 0,
    requirements TEXT[] DEFAULT '{}',
    what_you_learn TEXT[] DEFAULT '{}',
    promo_video_url TEXT,
    promo_video_source TEXT CHECK (promo_video_source IN ('youtube', 'vimeo')),
    thumbnail_url TEXT,
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'pending', 'verified')),
    level TEXT DEFAULT 'beginner' CHECK (level IN ('beginner', 'intermediate', 'advanced')),
    language TEXT DEFAULT 'English',
    duration_total TEXT,
    lesson_count INTEGER DEFAULT 0
);

ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view verified courses"
    ON public.courses FOR SELECT
    USING (status = 'verified' OR creator_id = auth.uid() OR
        EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'));

CREATE POLICY "Instructors can create courses"
    ON public.courses FOR INSERT
    WITH CHECK (auth.uid() = creator_id AND
        EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('instructor', 'admin')));

CREATE POLICY "Instructors can update own courses"
    ON public.courses FOR UPDATE
    USING (creator_id = auth.uid() OR
        EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'));

CREATE POLICY "Instructors can delete own courses"
    ON public.courses FOR DELETE
    USING (creator_id = auth.uid() OR
        EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'));

CREATE INDEX idx_courses_creator ON public.courses(creator_id);
CREATE INDEX idx_courses_category ON public.courses(category_id);
CREATE INDEX idx_courses_status ON public.courses(status);

-- ============================================
-- SECTIONS
-- ============================================
CREATE TABLE public.sections (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    "order" INTEGER DEFAULT 0
);

ALTER TABLE public.sections ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view sections of visible courses"
    ON public.sections FOR SELECT
    USING (
        EXISTS (SELECT 1 FROM public.courses WHERE id = course_id AND (status = 'verified' OR creator_id = auth.uid()))
    );

CREATE POLICY "Course creators can manage sections"
    ON public.sections FOR ALL
    USING (
        EXISTS (SELECT 1 FROM public.courses WHERE id = course_id AND creator_id = auth.uid())
    );

CREATE INDEX idx_sections_course ON public.sections(course_id);

-- ============================================
-- LESSONS
-- ============================================
CREATE TABLE public.lessons (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    section_id UUID REFERENCES public.sections(id) ON DELETE CASCADE NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    info TEXT,
    duration_seconds INTEGER DEFAULT 0,
    duration_text TEXT,
    video_file_url TEXT,
    video_file_source TEXT CHECK (video_file_source IN ('youtube', 'vimeo')),
    "order" INTEGER DEFAULT 0,
    is_preview BOOLEAN DEFAULT FALSE
);

ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view preview lessons"
    ON public.lessons FOR SELECT
    USING (
        is_preview = TRUE OR
        EXISTS (
            SELECT 1 FROM public.sections s
            JOIN public.courses c ON s.course_id = c.id
            WHERE s.id = section_id AND (c.creator_id = auth.uid() OR
                EXISTS (SELECT 1 FROM public.enrollments WHERE user_id = auth.uid() AND course_id = c.id))
        )
    );

CREATE POLICY "Course creators can manage lessons"
    ON public.lessons FOR ALL
    USING (
        EXISTS (
            SELECT 1 FROM public.sections s
            JOIN public.courses c ON s.course_id = c.id
            WHERE s.id = section_id AND c.creator_id = auth.uid()
        )
    );

CREATE INDEX idx_lessons_section ON public.lessons(section_id);

-- ============================================
-- REVIEWS
-- ============================================
CREATE TABLE public.reviews (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE NOT NULL,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    body TEXT NOT NULL,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    UNIQUE(course_id, user_id)
);

ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view reviews"
    ON public.reviews FOR SELECT
    USING (true);

CREATE POLICY "Enrolled users can create reviews"
    ON public.reviews FOR INSERT
    WITH CHECK (auth.uid() = user_id AND
        EXISTS (SELECT 1 FROM public.enrollments WHERE user_id = auth.uid() AND course_id = reviews.course_id));

CREATE POLICY "Users can update own reviews"
    ON public.reviews FOR UPDATE
    USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own reviews"
    ON public.reviews FOR DELETE
    USING (auth.uid() = user_id);

CREATE INDEX idx_reviews_course ON public.reviews(course_id);
CREATE INDEX idx_reviews_user ON public.reviews(user_id);

-- ============================================
-- ENROLLMENTS
-- ============================================
CREATE TABLE public.enrollments (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE NOT NULL,
    progress NUMERIC(5, 2) DEFAULT 0,
    completed_lessons TEXT[] DEFAULT '{}',
    completed_at TIMESTAMP WITH TIME ZONE,
    UNIQUE(user_id, course_id)
);

ALTER TABLE public.enrollments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own enrollments"
    ON public.enrollments FOR SELECT
    USING (auth.uid() = user_id OR
        EXISTS (SELECT 1 FROM public.courses WHERE id = course_id AND creator_id = auth.uid()));

CREATE POLICY "Users can create enrollments"
    ON public.enrollments FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own enrollments"
    ON public.enrollments FOR UPDATE
    USING (auth.uid() = user_id);

CREATE INDEX idx_enrollments_user ON public.enrollments(user_id);
CREATE INDEX idx_enrollments_course ON public.enrollments(course_id);

-- ============================================
-- CONVERSATIONS
-- ============================================
CREATE TABLE public.conversations (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    participants UUID[] NOT NULL,
    last_message TEXT,
    unread_count INTEGER DEFAULT 0
);

ALTER TABLE public.conversations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Participants can view conversations"
    ON public.conversations FOR SELECT
    USING (auth.uid() = ANY(participants));

CREATE POLICY "Users can create conversations"
    ON public.conversations FOR INSERT
    WITH CHECK (auth.uid() = ANY(participants));

CREATE POLICY "Participants can update conversations"
    ON public.conversations FOR UPDATE
    USING (auth.uid() = ANY(participants));

-- ============================================
-- MESSAGES
-- ============================================
CREATE TABLE public.messages (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    conversation_id UUID REFERENCES public.conversations(id) ON DELETE CASCADE NOT NULL,
    sender_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    body TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE
);

ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Conversation participants can view messages"
    ON public.messages FOR SELECT
    USING (
        EXISTS (SELECT 1 FROM public.conversations WHERE id = conversation_id AND auth.uid() = ANY(participants))
    );

CREATE POLICY "Users can send messages in their conversations"
    ON public.messages FOR INSERT
    WITH CHECK (auth.uid() = sender_id AND
        EXISTS (SELECT 1 FROM public.conversations WHERE id = conversation_id AND auth.uid() = ANY(participants)));

CREATE POLICY "Users can update own messages"
    ON public.messages FOR UPDATE
    USING (auth.uid() = sender_id);

CREATE INDEX idx_messages_conversation ON public.messages(conversation_id);
CREATE INDEX idx_messages_sender ON public.messages(sender_id);

-- ============================================
-- PLATFORM CONFIG
-- ============================================
CREATE TABLE public.platform_config (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    platform_fee NUMERIC(5, 2) DEFAULT 15.00,
    site_name TEXT DEFAULT 'AI Courses',
    site_description TEXT DEFAULT 'The Modern Lyceum — Where Mastery Begins'
);

ALTER TABLE public.platform_config ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view platform config"
    ON public.platform_config FOR SELECT
    USING (true);

CREATE POLICY "Admins can update platform config"
    ON public.platform_config FOR UPDATE
    USING (
        EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
    );

-- Insert default config
INSERT INTO public.platform_config (site_name, site_description, platform_fee)
VALUES ('AI Courses', 'The Modern Lyceum — Where Mastery Begins', 15.00);

-- ============================================
-- HELPER FUNCTIONS
-- ============================================

-- Update course rating when a review is added/updated/deleted
CREATE OR REPLACE FUNCTION public.update_course_rating()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE public.courses
    SET
        rating = COALESCE((SELECT AVG(rating)::NUMERIC(2,1) FROM public.reviews WHERE course_id = COALESCE(NEW.course_id, OLD.course_id)), 0),
        review_count = (SELECT COUNT(*) FROM public.reviews WHERE course_id = COALESCE(NEW.course_id, OLD.course_id))
    WHERE id = COALESCE(NEW.course_id, OLD.course_id);
    RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_review_change
    AFTER INSERT OR UPDATE OR DELETE ON public.reviews
    FOR EACH ROW EXECUTE FUNCTION public.update_course_rating();

-- Update conversation timestamp when a message is sent
CREATE OR REPLACE FUNCTION public.update_conversation_on_message()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE public.conversations
    SET updated_at = NOW(), last_message = NEW.body
    WHERE id = NEW.conversation_id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_message_sent
    AFTER INSERT ON public.messages
    FOR EACH ROW EXECUTE FUNCTION public.update_conversation_on_message();
