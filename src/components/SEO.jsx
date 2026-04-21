import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, keywords, canonical, type = 'website', image }) => {
    const siteName = 'skill.stackfellows.com';
    const fullTitle = `${title} | ${siteName}`;

    const defaultKeywords = "web development, website development, web developer, HTML, CSS, JavaScript, React, Node.js, MERN stack, Full-stack development, Stack Fellows, skill.stackfellows.com, coding bootcamp, learn full stack development, web development certification, web development course in Pakistan, IT courses in Lahore, web development courses in Karachi, best software house for internship, SMIT admission, Saylani Mass IT Training course, SMIT web and mobile app development, SMIT free courses, PIAIC web development, Arif Alvi PIAIC courses equivalent, Jawan Pakistan web development, Bano Qabil courses, PNY Trainings web development, Enablers IT courses, Corvit systems Lahore, NAVTTC courses, NAVTTC free IT courses, NAVTTC web development 2026, Prime Minister youth skills development program web development, DigiSkills.pk, DigiSkills free online courses, DigiSkills training program, Freelancing course in Pakistan, How to earn money online in Pakistan, Work from home skills for students, Government of Pakistan free IT training, Coursera web development cert, Udemy full stack bootcamp, freeCodeCamp alternative, Codecademy pro alternative, Udacity nanodegree, Udacity web development, Uacademy full stack certification";
    const finalKeywords = keywords ? `${keywords}, ${defaultKeywords}` : defaultKeywords;
    
    // JSON-LD Structured Data for Organization/Education
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "EducationalOrganization",
        "name": "Stack Fellows",
        "url": "https://skill.stackfellows.com",
        "logo": "https://skill.stackfellows.com/stack-svg.png",
        "description": description,
        "address": {
            "@type": "PostalAddress",
            "addressLocality": "Lahore",
            "addressCountry": "PK"
        },
        "sameAs": [
            "https://web.facebook.com/profile.php?id=61578054973191",
            "https://www.instagram.com/stackfellows_grow_it/",
            "https://github.com/Stackfellows"
        ]
    };

    return (
        <Helmet>
            {/* Standard metadata tags */}
            <title>{fullTitle}</title>
            <meta name="description" content={description} />
            <meta name="keywords" content={finalKeywords} />
            {canonical && <link rel="canonical" href={canonical} />}

            {/* Open Graph / Facebook */}
            <meta property="og:type" content={type} />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description} />
            {image && <meta property="og:image" content={image} />}
            <meta property="og:url" content={canonical || 'https://skill.stackfellows.com'} />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={description} />
            {image && <meta name="twitter:image" content={image} />}

            {/* JSON-LD Structured Data */}
            <script type="application/ld+json">
                {JSON.stringify(structuredData)}
            </script>
        </Helmet>
    );
};

export default SEO;
