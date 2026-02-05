import { generateMetadata as genMeta } from "@/lib/metadata";
import ContactClient from "./ContactClient";

export const metadata = genMeta({
    title: "Contact Us",
    description: "Get in touch with MOYO Trail. We're here to help with your African adventure gear, order inquiries, and expert advice.",
    path: "/contact",
});

export default function ContactPage() {
    return <ContactClient />;
}
