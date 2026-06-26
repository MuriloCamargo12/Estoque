"use client"; 
import { useEffect } from "react";
import "aos/dist/aos.css";
import AOS from "aos";

export function AosInit() {
    useEffect(() => {
        AOS.init({
            duration: 800,
            once: true,
        });
    });

    return null;
}