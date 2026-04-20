export const MOCK_USER = {
    _id: "partner_123",
    name: "John Doe",
    email: "john@easysolutions.com",
    mobile: "9876543210",
    profile_picture: "https://randomuser.me/api/portraits/men/1.jpg",
    city: "New Delhi",
    check: false, // Changed to false so that Name Add or Document Update screens shown
    addharStatus: false,
    selfieStatus: false,
};

export const MOCK_PARTNER_PROFILE = {
    _id: "profile_123",
    userId: "partner_123",
    businessName: "JD Quick Services",
    address: "123, Tech Park, Okhla Phase 3",
    city: "New Delhi",
    state: "Delhi",
    pincode: "110020",
    experience: "5 Years",
    category: "Plumbing, Electrical",
    isVerified: true,
    rating: 4.8,
    accountStatus: "active",
};

export const MOCK_HOME_DASHBOARD = {
    ORDERED: 1000,
    ACCEPTED: 5,
    COMPLETED: 154,
    ALLORDER: 171,
    todayEarnings: 2450,
    totalEarnings: 85400,
};

export const MOCK_ORDERS = [
    {
        _id: "order_001",
        status: "pending",
        date: "28 Aug 2023 : 03:32 PM",
        netAmount: "450",
        totalOfferDiscount: "50",
        taxAmount: "0",
        orderTotal: "400",
        address: {
            address: "Plot 45, Sector 12, Dwarka",
            landmark: "Near Metro Station",
            city: "New Delhi",
            pinCode: "110075",
        },
        product: [
            {
                quantity: 1,
                price: "450",
                productId: {
                    title: "Plumbing Service - Kitchen Tap Repair",
                    thumnail: "dummy_image.png",
                },
            },
        ],
        customerId: {
            phoneNumber: "9876543210",
        },
    },
    {
        _id: "order_002",
        status: "accepted",
        date: "28 Aug 2023 : 04:15 PM",
        netAmount: "800",
        totalOfferDiscount: "100",
        taxAmount: "50",
        orderTotal: "750",
        address: {
            address: "Apartment 202, Sunshine Residency",
            landmark: "Opposite City Mall",
            city: "New Delhi",
            pinCode: "110020",
        },
        product: [
            {
                quantity: 1,
                price: "800",
                productId: {
                    title: "Electrical Repair - Main Breaker",
                    thumnail: "dummy_image.png",
                },
            },
        ],
        customerId: {
            phoneNumber: "9876543211",
        },
    },
    {
        _id: "order_003",
        status: "working",
        date: "28 Aug 2023 : 05:00 PM",
        netAmount: "600",
        totalOfferDiscount: "0",
        taxAmount: "30",
        orderTotal: "630",
        address: {
            address: "House 123, Sector 5",
            landmark: "Near Central Park",
            city: "Gurugram",
            pinCode: "122001",
        },
        product: [
            {
                quantity: 1,
                price: "600",
                productId: {
                    title: "AC Filter Cleaning Service",
                    thumnail: "dummy_image.png",
                },
            },
        ],
        customerId: {
            phoneNumber: "9876543215",
        },
    },
    {
        _id: "order_004",
        status: "completed",
        date: "27 Aug 2023 : 09:00 AM",
        netAmount: "1200",
        totalOfferDiscount: "0",
        taxAmount: "120",
        orderTotal: "1320",
        address: {
            address: "Villa 10, Green Meadows",
            landmark: "Gate No 3",
            city: "Gurugram",
            pinCode: "122001",
        },
        product: [
            {
                quantity: 2,
                price: "600",
                productId: {
                    title: "Deep Home Cleaning Package",
                    thumnail: "dummy_image.png",
                },
            },
        ],
        customerId: {
            phoneNumber: "9876543212",
        },
    },
    {
        _id: "order_005",
        status: "completed",
        date: "26 Aug 2023 : 11:30 AM",
        netAmount: "850",
        totalOfferDiscount: "50",
        taxAmount: "0",
        orderTotal: "800",
        address: {
            address: "Flat 4B, Blue Towers",
            landmark: "Near Market",
            city: "New Delhi",
            pinCode: "110045",
        },
        product: [
            {
                quantity: 1,
                price: "850",
                productId: {
                    title: "Sofa Dry Cleaning - 3 Seater",
                    thumnail: "dummy_image.png",
                },
            },
        ],
        customerId: {
            phoneNumber: "9876543219",
        },
    },
    {
        _id: "order_006",
        status: "completed",
        date: "26 Aug 2023 : 02:20 PM",
        netAmount: "500",
        totalOfferDiscount: "0",
        taxAmount: "45",
        orderTotal: "545",
        address: {
            address: "D-14, Green Park",
            landmark: "Behind Park",
            city: "New Delhi",
            pinCode: "110016",
        },
        product: [
            {
                quantity: 1,
                price: "500",
                productId: {
                    title: "Kitchen Fan Installation",
                    thumnail: "dummy_image.png",
                },
            },
        ],
        customerId: {
            phoneNumber: "9876543220",
        },
    },
    {
        _id: "order_007",
        status: "completed",
        date: "25 Aug 2023 : 10:15 AM",
        netAmount: "2100",
        totalOfferDiscount: "100",
        taxAmount: "180",
        orderTotal: "2180",
        address: {
            address: "Sector 45, Gurgaon",
            landmark: "Near Mall",
            city: "Gurugram",
            pinCode: "122003",
        },
        product: [
            {
                quantity: 1,
                price: "2100",
                productId: {
                    title: "Full Bathroom Deep Cleaning",
                    thumnail: "dummy_image.png",
                },
            },
        ],
        customerId: {
            phoneNumber: "9876543221",
        },
    },
    {
        _id: "order_008",
        status: "completed",
        date: "24 Aug 2023 : 04:45 PM",
        orderTotal: "350",
        product: [{ productId: { title: "Door Lock Fix" } }],
    },
    {
        _id: "order_009",
        status: "completed",
        date: "24 Aug 2023 : 11:20 AM",
        orderTotal: "1100",
        product: [{ productId: { title: "Curtain Installation" } }],
    },
    {
        _id: "order_010",
        status: "completed",
        date: "23 Aug 2023 : 09:15 AM",
        orderTotal: "850",
        product: [{ productId: { title: "Sofa Spa Service" } }],
    },
    {
        _id: "order_011",
        status: "completed",
        date: "22 Aug 2023 : 03:40 PM",
        orderTotal: "2200",
        product: [{ productId: { title: "Kitchen Deep Clean" } }],
    },
];

export const MOCK_COMPANY_INFO = {
    name: "Easy Solutions Partners",
    contactEmail: "support@easysolutions.com",
    contactPhone: "+91 88888 77777",
    address: "Head Office: Cyber Hub, Gurgaon",
    version: "1.0.5",
};

export const MOCK_CHAT_THREADS = [
    {
        _id: "thread_123",
        messages: [
            { _id: 1, text: "Welcome to Easy Solutions Partner Support!", createdAt: new Date(), user: { _id: 2, name: 'Support' } },
            { _id: 2, text: "How can I help you today?", createdAt: new Date(), user: { _id: 2, name: 'Support' } },
        ]
    }
];

export const MOCK_SUPPORT_QUESTIONS = [
    { _id: "q1", question: "How to update my bank details?", answer: "Go to Profile > Bank Settings." },
    { _id: "q2", question: "When will I get my payout?", answer: "Payouts are processed every Monday." },
];
