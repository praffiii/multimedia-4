CREATE TABLE "anggota" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "anggota_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"nama" varchar(255) NOT NULL,
	"nim" varchar(20) NOT NULL UNIQUE,
	"umur" integer NOT NULL,
	"jurusan" varchar(255) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "mahasiswa" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "mahasiswa_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"nama" varchar(255) NOT NULL,
	"nim" varchar(20) NOT NULL UNIQUE,
	"umur" integer NOT NULL,
	"jurusan" varchar(255) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "users_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"nama" varchar(255) NOT NULL,
	"email" varchar(255) NOT NULL UNIQUE,
	"password" varchar(255) NOT NULL
);
