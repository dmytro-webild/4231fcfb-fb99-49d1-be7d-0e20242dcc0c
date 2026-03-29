"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="mediumSmall"
        sizing="large"
        background="none"
        cardStyle="solid"
        primaryButtonStyle="flat"
        secondaryButtonStyle="solid"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Reviews",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "cta",
        },
      ]}
      brandName="Elite Roofing"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardScroll
      background={{
        variant: "gradient-bars",
      }}
      title="Elite Roofing Services in Homer Glen"
      description="Your trusted partner for 18 years. Premium craftsmanship, expert installation, and reliable results that protect your investment."
      buttons={[
        {
          text: "Get Free Estimate",
          href: "#cta",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/high-angle-beautiful-roof-wooden-house_23-2149343706.jpg?_wi=1"
      imageAlt="Luxury home with premium roof"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardThree
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      features={[
        {
          id: "s1",
          title: "Roof Installation",
          description: "High-end shingles and materials installed for longevity.",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-beautiful-roof-wooden-house_23-2149343706.jpg?_wi=2",
        },
        {
          id: "s2",
          title: "Roof Repair",
          description: "Quick, efficient fixes to protect your home from leaks.",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-beautiful-roof-wooden-house_23-2149343706.jpg?_wi=3",
        },
        {
          id: "s3",
          title: "Inspection",
          description: "Detailed assessments to ensure your roof is in peak condition.",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-beautiful-roof-wooden-house_23-2149343706.jpg?_wi=4",
        },
      ]}
      title="Comprehensive Roofing Services"
      description="Providing elite roofing solutions for homeowners who value durability and style."
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "18 Years of Trusted Experience",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/man-working-roof-with-drill_23-2148748774.jpg",
          alt: "About us",
        },
      ]}
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "John Doe",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-with-book-kitchen_23-2148294003.jpg?_wi=1",
        },
        {
          id: "t2",
          name: "Jane Smith",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-man-taking-keys-from-realtor-woman-standing-indoors_259150-58367.jpg",
        },
        {
          id: "t3",
          name: "Mike Johnson",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-white-shirt-black-pants-looking-happy-cheerful-showing-thumbs-up-sitting-chair-light-living-room_141793-98823.jpg",
        },
        {
          id: "t4",
          name: "Sarah Miller",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-working-roof_23-2149343653.jpg",
        },
        {
          id: "t5",
          name: "David Wilson",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-with-book-kitchen_23-2148294003.jpg?_wi=2",
        },
      ]}
      cardTitle="What Our Clients Say"
      cardTag="Reviews"
      cardAnimation="blur-reveal"
    />
  </div>

  <div id="cta" data-section="cta">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      tag="Contact Us"
      title="Ready for your new roof?"
      description="Call us now at (555) 123-4567 for a consultation or request your free estimate below."
      inputPlaceholder="Enter your phone number"
      buttonText="Request Call"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Elite Roofing",
          items: [
            {
              label: "Homer Glen, IL",
              href: "#",
            },
            {
              label: "(555) 123-4567",
              href: "tel:5551234567",
            },
          ],
        },
        {
          title: "Services",
          items: [
            {
              label: "Installation",
              href: "#services",
            },
            {
              label: "Repairs",
              href: "#services",
            },
          ],
        },
      ]}
      logoText="Elite Roofing"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
