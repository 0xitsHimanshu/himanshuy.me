"use client";
import { useState, useEffect } from "react";
import { Navbar } from "@/components/navbar";
import { ResumeButton } from "@/components/resume-button";
import { Introduction } from "@/components/introduction";
import { Skills } from "@/components/skills";
import { Experience } from "@/components/experience";
import { Project } from "@/components/projects";
import { Footer } from "@/components/footer";
import { MobileNavbar } from "@/components/mobile-footer";
import { Cursor } from "@/components/ui/cursor";


export default function Home() {
  return (
    <main className="min-h-screen relative scroll-smooth select-none overflow-x-hidden max-w-[100vw] w-full">
      <Navbar />
      <ResumeButton />
      <Introduction />
      <Skills />
      <Experience />
      <Project />
      <Footer />
      <MobileNavbar />
      <Cursor cursorClass="border-purple-500 hidden md:inline-block" />
    </main>
  );
}
