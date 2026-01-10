CREATE TABLE "academic_session" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"start_date" date NOT NULL
);
--> statement-breakpoint
CREATE TABLE "auth_session" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"expires_at" timestamp with time zone NOT NULL
);
--> statement-breakpoint
CREATE TABLE "competition" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"date" date NOT NULL,
	"session_id" integer,
	"university_id" integer
);
--> statement-breakpoint
CREATE TABLE "competition_group" (
	"id" serial PRIMARY KEY NOT NULL,
	"competition_id" integer NOT NULL,
	"event" "wca_event" NOT NULL,
	"round" integer NOT NULL,
	"group" integer NOT NULL,
	CONSTRAINT "competition_group_competition_id_event_round_group_unique" UNIQUE("competition_id","event","round","group"),
	CONSTRAINT "round_valid" CHECK ("competition_group"."round" > 0),
	CONSTRAINT "group_valid" CHECK ("competition_group"."group" > 0)
);
--> statement-breakpoint
CREATE TABLE "competitor" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"university_id" integer
);
--> statement-breakpoint
CREATE TABLE "competition_registration" (
	"id" serial PRIMARY KEY NOT NULL,
	"competitor_id" integer NOT NULL,
	"competition_id" integer NOT NULL,
	"university_id" integer,
	CONSTRAINT "competitor_competition_unique" UNIQUE("competitor_id","competition_id")
);
--> statement-breakpoint
CREATE TABLE "user" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"password_hash" text NOT NULL,
	"permission_level" "permission_level",
	CONSTRAINT "user_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "ranking" (
	"id" serial PRIMARY KEY NOT NULL,
	"competitor_id" integer NOT NULL,
	"computed_after_competition" integer NOT NULL,
	"event" "wca_event" NOT NULL,
	"value" integer,
	CONSTRAINT "ranking_competitor_id_computed_after_competition_event_unique" UNIQUE("competitor_id","computed_after_competition","event"),
	CONSTRAINT "ranking_valid" CHECK ("ranking"."value" >= 0)
);
--> statement-breakpoint
CREATE TABLE "result" (
	"id" serial PRIMARY KEY NOT NULL,
	"competition_group_id" integer NOT NULL,
	"competition_registration_id" integer NOT NULL,
	"time_1" integer NOT NULL,
	"time_2" integer NOT NULL,
	"time_3" integer NOT NULL,
	"time_4" integer NOT NULL,
	"time_5" integer NOT NULL,
	"single" integer NOT NULL,
	"average" integer NOT NULL,
	CONSTRAINT "time1_valid" CHECK ("result"."time_1" >= -2),
	CONSTRAINT "time2_valid" CHECK ("result"."time_2" >= -2),
	CONSTRAINT "time3_valid" CHECK ("result"."time_3" >= -2),
	CONSTRAINT "time4_valid" CHECK ("result"."time_4" >= -2),
	CONSTRAINT "time5_valid" CHECK ("result"."time_5" >= -2),
	CONSTRAINT "single_valid" CHECK ("result"."single" >= -2),
	CONSTRAINT "average_valid" CHECK ("result"."average" >= -2)
);
--> statement-breakpoint
CREATE TABLE "scramble" (
	"id" serial PRIMARY KEY NOT NULL,
	"competition_group_id" integer NOT NULL,
	"scramble_num" integer NOT NULL,
	"scramble" text NOT NULL,
	CONSTRAINT "unique_scramble_num_per_set" UNIQUE("competition_group_id","scramble_num")
);
--> statement-breakpoint
CREATE TABLE "university" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	CONSTRAINT "university_name_unique" UNIQUE("name")
);
--> statement-breakpoint
ALTER TABLE "auth_session" ADD CONSTRAINT "auth_session_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "competition" ADD CONSTRAINT "competition_session_id_academic_session_id_fk" FOREIGN KEY ("session_id") REFERENCES "public"."academic_session"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "competition" ADD CONSTRAINT "competition_university_id_university_id_fk" FOREIGN KEY ("university_id") REFERENCES "public"."university"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "competition_group" ADD CONSTRAINT "competition_group_competition_id_competition_id_fk" FOREIGN KEY ("competition_id") REFERENCES "public"."competition"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "competitor" ADD CONSTRAINT "competitor_university_id_university_id_fk" FOREIGN KEY ("university_id") REFERENCES "public"."university"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "competition_registration" ADD CONSTRAINT "competition_registration_competitor_id_competitor_id_fk" FOREIGN KEY ("competitor_id") REFERENCES "public"."competitor"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "competition_registration" ADD CONSTRAINT "competition_registration_competition_id_competition_id_fk" FOREIGN KEY ("competition_id") REFERENCES "public"."competition"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "competition_registration" ADD CONSTRAINT "competition_registration_university_id_university_id_fk" FOREIGN KEY ("university_id") REFERENCES "public"."university"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ranking" ADD CONSTRAINT "ranking_competitor_id_competitor_id_fk" FOREIGN KEY ("competitor_id") REFERENCES "public"."competitor"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ranking" ADD CONSTRAINT "ranking_computed_after_competition_competition_id_fk" FOREIGN KEY ("computed_after_competition") REFERENCES "public"."competition"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "result" ADD CONSTRAINT "result_competition_group_id_competition_group_id_fk" FOREIGN KEY ("competition_group_id") REFERENCES "public"."competition_group"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "result" ADD CONSTRAINT "result_competition_registration_id_competition_registration_id_fk" FOREIGN KEY ("competition_registration_id") REFERENCES "public"."competition_registration"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "scramble" ADD CONSTRAINT "scramble_competition_group_id_competition_group_id_fk" FOREIGN KEY ("competition_group_id") REFERENCES "public"."competition_group"("id") ON DELETE cascade ON UPDATE no action;