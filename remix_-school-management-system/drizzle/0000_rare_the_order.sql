CREATE TABLE IF NOT EXISTS "announcements" (
	"id" text PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"content" text NOT NULL,
	"category" text NOT NULL,
	"date" text NOT NULL,
	"author" text NOT NULL,
	"target_audience" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "attendance" (
	"id" text PRIMARY KEY NOT NULL,
	"date" text NOT NULL,
	"student_id" text NOT NULL,
	"status" text NOT NULL,
	"remarks" text
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "direct_messages" (
	"id" text PRIMARY KEY NOT NULL,
	"student_id" text NOT NULL,
	"sender" text NOT NULL,
	"text" text NOT NULL,
	"timestamp" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "document_materials" (
	"id" text PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"subject" text NOT NULL,
	"grade" text NOT NULL,
	"content" text NOT NULL,
	"url" text NOT NULL,
	"date" text NOT NULL,
	"author" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "fee_invoices" (
	"id" text PRIMARY KEY NOT NULL,
	"student_id" text NOT NULL,
	"title" text NOT NULL,
	"amount" double precision NOT NULL,
	"due_date" text NOT NULL,
	"status" text NOT NULL,
	"paid_date" text,
	"payment_method" text
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "grades" (
	"id" text PRIMARY KEY NOT NULL,
	"student_id" text NOT NULL,
	"subject" text NOT NULL,
	"score" double precision NOT NULL,
	"grade_letter" text NOT NULL,
	"exam_type" text NOT NULL,
	"date" text NOT NULL,
	"academic_year" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "qna_hub" (
	"id" text PRIMARY KEY NOT NULL,
	"question" text NOT NULL,
	"answer" text NOT NULL,
	"subject" text NOT NULL,
	"asked_by" text NOT NULL,
	"answered_by" text NOT NULL,
	"date" text NOT NULL,
	"category" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "schedules" (
	"id" text PRIMARY KEY NOT NULL,
	"grade" text NOT NULL,
	"academic_year" text NOT NULL,
	"day" text NOT NULL,
	"period_index" integer NOT NULL,
	"subject" text NOT NULL,
	"teacher_name" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "students" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"grade" text NOT NULL,
	"section" text NOT NULL,
	"email" text NOT NULL,
	"phone" text NOT NULL,
	"avatar" text,
	"attendance_rate" double precision DEFAULT 100 NOT NULL,
	"outstanding_fees" double precision DEFAULT 0 NOT NULL,
	"paid_fees" double precision DEFAULT 0 NOT NULL,
	"gpa" double precision DEFAULT 0 NOT NULL,
	"status" text DEFAULT 'Active' NOT NULL,
	"parent_name" text NOT NULL,
	"parent_email" text NOT NULL,
	"address" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "system_logs" (
	"id" text PRIMARY KEY NOT NULL,
	"timestamp" text NOT NULL,
	"operator" text NOT NULL,
	"role" text NOT NULL,
	"category" text NOT NULL,
	"description" text NOT NULL,
	"academic_year" text NOT NULL,
	"status" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "teachers" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"subject" text NOT NULL,
	"assigned_class" text NOT NULL,
	"email" text NOT NULL,
	"phone" text NOT NULL,
	"avatar" text,
	"status" text DEFAULT 'Active' NOT NULL,
	"salary" integer DEFAULT 0 NOT NULL,
	"hire_date" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "users" (
	"id" text PRIMARY KEY NOT NULL,
	"username" text NOT NULL,
	"password" text NOT NULL,
	"role" text NOT NULL,
	"name" text NOT NULL,
	"status" text DEFAULT 'Active' NOT NULL,
	"email" text,
	"uid" text,
	CONSTRAINT "users_username_unique" UNIQUE("username")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "virtual_classes" (
	"id" text PRIMARY KEY NOT NULL,
	"subject" text NOT NULL,
	"grade" text NOT NULL,
	"teacher_name" text NOT NULL,
	"topic" text NOT NULL,
	"date_time" text NOT NULL,
	"meet_url" text NOT NULL,
	"is_live" text DEFAULT 'false' NOT NULL
);
