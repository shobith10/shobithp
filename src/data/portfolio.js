export const portfolioData = {
    name: "Shobith P",
    title: "Senior Flutter Developer | Mobile Architect",
    headline: "Flutter, Dart, Android/Kotlin, iOS/Swift",
    subtitle: "Building secure, scalable mobile products with nearly 5 years of experience.",
    email: "shobithknb99@gmail.com",
    phone: "+91 9526772932",
    location: "Thrissur, Kerala, India",
    website: "https://portfolio.shobith.online",
    bio: "Senior Flutter Developer and Mobile Architect with nearly 5 years of experience designing, building, and shipping secure cross-platform products across healthcare, enterprise, and e-commerce. I specialize in modular Clean Architecture, measurable performance improvements, and Flutter-to-native integrations across Android and iOS.",

    about: [
        "I bring nearly 5 years of hands-on experience architecting, developing, testing, and releasing Flutter applications for healthcare, enterprise, and commerce. I focus on maintainable architecture, dependable offline and real-time experiences, and secure handling of sensitive data.",
        "At Grapes Innovative Solutions, I build and guide cross-platform products used in clinical and enterprise workflows. My work spans modular architecture, native platform channels, performance profiling, developer mentorship, release automation, and AI-assisted engineering with security and test validation.",
        "I enjoy turning complex product requirements into reliable mobile systems—and helping teams ship them with confidence."
    ],

    experience: [
        {
            title: "Senior Flutter Developer",
            company: "Grapes Innovative Solutions",
            location: "Infopark, Thrissur",
            period: "Apr 2023 – Present",
            responsibilities: [
                "Introduced modular Clean Architecture with Riverpod/BLoC, increasing cross-project code reusability by 40% and reducing bundle size by 10%.",
                "Mentored developers and interns; established PR reviews and linting standards that reduced production defects by 30%.",
                "Used Flutter DevTools and Crashlytics to profile performance and reliability, contributing to a 25% increase in user engagement.",
                "Built Kotlin/Swift Platform Channel integrations for biometrics and encrypted local storage, supporting clinical data security.",
                "Owned CI/CD and staged rollouts for 10+ Play Store and App Store applications.",
                "Adopted Cursor, Claude Code, and GitHub Copilot for enterprise AI workflows with security review and test validation."
            ]
        },
        {
            title: "Flutter & Mobile Application Developer",
            company: "Techgebra Software LLP",
            location: "Govt. Cyberpark, Calicut",
            period: "Dec 2021 – Mar 2023",
            responsibilities: [
                "Delivered full-lifecycle applications for e-commerce, POS billing, and enterprise workflows.",
                "Implemented offline-first synchronization and Bluetooth thermal-printer integrations.",
                "Built responsive real-time features with WebSockets and resilient REST interceptors.",
                "Contributed unit/widget tests, Agile delivery, and reliable release practices."
            ]
        }
    ],

    projects: [
        {
            title: "DoctorG & Ghealth",
            category: "Healthcare",
            description: "Telemedicine and hospital EMR for Android and iOS, connecting patients with clinical teams and streamlining care.",
            impact: ["70% faster clinical decision-making", "60% broader remote consultation access for bedridden patients"],
            architecture: ["Flutter", "Clean Architecture", "MethodChannels", "Riverpod/BLoC"],
            technologies: ["WebSockets", "Encrypted EMR", "Razorpay", "Crashlytics"],
            security: "Encrypted EMR records and secure native integrations for sensitive clinical workflows.",
            performance: "Real-time clinical updates and performance monitoring with Crashlytics.",
            icon: "DG"
        },
        {
            title: "Oncology & Dental Clinical Suites",
            category: "Healthcare",
            description: "Multi-role clinical management applications for oncology and dental teams across Android and iOS.",
            impact: ["Connected multi-user clinical workflows", "Offline access with reliable synchronization"],
            architecture: ["Flutter", "Clean Architecture", "Feature modularization"],
            technologies: ["Offline-first persistence", "Multi-user sync", "Role-based workflows"],
            security: "Strict data-sensitivity controls and role-aware access for clinical information.",
            performance: "Local-first workflows keep essential tasks responsive when connectivity is limited.",
            icon: "CL"
        },
        {
            title: "GOffice",
            category: "Enterprise",
            description: "Enterprise digital approval and workflow platform for Android, iOS, and Flutter Web, replacing manual paper approvals.",
            impact: ["Unified cross-platform codebase", "Digitized document routing and approval workflows"],
            architecture: ["Flutter", "Flutter Web", "Role-based architecture"],
            technologies: ["Encrypted document routing", "Multi-platform workflows"],
            security: "Encrypted document routing with role-based access controls.",
            performance: "A unified Flutter codebase supports consistent workflows across mobile and web.",
            icon: "GO"
        },
        {
            title: "Mazra Fresh",
            category: "E-commerce",
            description: "High-volume e-commerce and delivery applications for Android and iOS with live order tracking.",
            impact: ["40% faster order fulfillment"],
            architecture: ["Flutter", "Optimized state management", "Real-time updates"],
            technologies: ["Live order tracking", "E-commerce", "Delivery workflows"],
            security: "Secure API-driven order and customer workflows.",
            performance: "Optimized state management and live tracking improved fulfillment speed by 40%.",
            icon: "MF"
        }
    ],

    skills: {
        groups: [
            {
                title: "Flutter & Dart Ecosystem",
                skills: ["Flutter 3.x", "Dart", "Isolates", "Impeller/Skia profiling", "Flutter Web", "Android TV", "Custom animations"]
            },
            {
                title: "Architecture & State Management",
                skills: ["Clean Architecture", "Feature modularization", "MVVM", "MVC", "BLoC", "Riverpod", "Provider", "GetX", "get_it/injectable"]
            },
            {
                title: "Native Interop & Platform Depth",
                skills: ["MethodChannel/EventChannel", "Kotlin", "Jetpack Compose", "Swift", "SwiftUI", "FCM/APNs", "Deep Linking", "Bluetooth/Hardware SDKs"]
            },
            {
                title: "Data, Networking & Security",
                skills: ["REST/Dio/Retrofit", "WebSockets", "SQLite/Hive/Isar/DataStore", "KeyStore/Keychain", "Certificate Pinning", "Biometric Auth", "Razorpay"]
            },
            {
                title: "Testing, DevOps & Observability",
                skills: ["flutter_test/Mockito", "GitHub Actions/Codemagic/Fastlane", "Firebase Auth/Firestore/Crashlytics/Performance", "Play Console & App Store Connect"]
            },
            {
                title: "AI-Assisted Engineering",
                skills: ["Cursor", "Claude Code", "GitHub Copilot", "AI-assisted test generation", "Refactoring & validation"]
            }
        ]
    },

    achievements: [
        {
            title: "Architecture & Reuse",
            description: "Modular Clean Architecture increased cross-project code reusability by 40%.",
            icon: "AR"
        },
        {
            title: "Reliable Releases",
            description: "CI/CD and staged rollouts across more than 10 Play Store and App Store applications.",
            icon: "RR"
        },
        {
            title: "Mentorship & Quality",
            description: "Developer mentorship and PR/linting standards reduced production defects by 30%.",
            icon: "MQ"
        },
        {
            title: "Community Lead",
            description: "Lead the Syncircle Tech Community through meetups, webinars, and mentorship on Flutter architecture, mobile engineering, and AI workflows.",
            icon: "SC"
        }
    ],

    community: [
        {
            title: "Community Lead",
            organization: "Syncircle Tech Community",
            details: "Meetups, technical webinars, and mentorship on Flutter architecture, mobile engineering, and AI workflows."
        },
        {
            title: "Continuous Learning",
            organization: "Advanced Flutter: Build Enterprise-Ready Apps — Udemy, 2026",
            details: "Actively upskilling in native Android (Kotlin/Compose) and iOS (Swift/SwiftUI)."
        }
    ],

    certifications: [
        {
            title: "Advanced Flutter: Build Enterprise-Ready Apps",
            issuer: "Udemy",
            year: "2026",
            url: "http://ude.my/UC-75d6cc21-9842-4a64-8d49-9eaccdc7b146"
        }
    ],

    education: {
        degree: "B.Tech in Information Technology",
        institution: "MES College of Engineering, Kuttippuram (KTU University)",
        year: "2017 – 2021"
    },

    socialLinks: [
        { platform: "GitHub", icon: "github", url: "https://github.com/shobith10" },
        { platform: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/shobithp/" },
        { platform: "Email", icon: "mail", url: "mailto:shobithknb99@gmail.com" }
    ],

    sections: [
        "Home",
        "About",
        "Experience",
        "Projects",
        "Skills",
        "Achievements",
        "Contact"
    ]
};
