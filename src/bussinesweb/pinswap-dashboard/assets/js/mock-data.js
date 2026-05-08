const navItems = [
    { key: "dashboard", label: "Dashboard", icon: "dashboard" },
    { key: "sustainability", label: "Sustainability", icon: "leaf" },
    { key: "organizations", label: "Organizations", icon: "organization" },
    { key: "downloads", label: "Downloads", icon: "download" },
    { key: "activity", label: "Activity", icon: "activity" },
    { key: "settings", label: "Settings", icon: "settings" }
];

const roleMeta = {
    user: {
        label: "Người dùng",
        icon: "user",
        title: "User Sustainability Portal",
        kicker: "Eco-community dashboard"
    },
    business: {
        label: "Doanh nghiệp",
        icon: "business",
        title: "PinSwap Enterprise Portal",
        kicker: "Business registration"
    }
};

const mockUser = {
    name: "Linh Nguyễn",
    initials: "LN",
    status: "Tài khoản đã xác minh",
    role: "Eco Contributor",
    greenScore: 842,
    scoreProgress: 84,
    level: "Climate Ally",
    badges: ["Pin Guardian", "Circular Starter", "7-day Streak"],
    location: "TP. Hồ Chí Minh",
    joined: "Tham gia từ 03/2026"
};

const mockApps = [
    {
        platform: "Android APK",
        icon: "android",
        tone: "success",
        version: "2.8.4",
        size: "68 MB",
        date: "28/04/2026",
        note: "Quét QR chiến dịch, đồng bộ điểm xanh offline và cải thiện lịch sử đóng góp."
    },
    {
        platform: "iOS App Store",
        icon: "apple",
        tone: "blue",
        version: "2.8.1",
        size: "142 MB",
        date: "24/04/2026",
        note: "Theo dõi tác động cá nhân, nhận huy hiệu mới và lưu điểm tham gia chiến dịch."
    },
    {
        platform: "Windows Desktop",
        icon: "desktop",
        tone: "slate",
        version: "1.6.0",
        size: "121 MB",
        date: "18/04/2026",
        note: "Bảng điều khiển phụ cho kiosk doanh nghiệp, xuất báo cáo CSV và đồng bộ nhóm."
    }
];

const mockOrganizations = [
    {
        name: "GreenLoop Vietnam",
        logo: "GL",
        field: "Công nghệ môi trường",
        code: "GLV-2048",
        members: 1240,
        level: "Impact Leader",
        city: "TP. Hồ Chí Minh",
        summary: "Xây dựng mạng lưới dữ liệu tái chế pin cho doanh nghiệp xanh."
    },
    {
        name: "EcoSchool Network",
        logo: "ES",
        field: "Giáo dục bền vững",
        code: "ESN-1187",
        members: 860,
        level: "Community Builder",
        city: "Hà Nội",
        summary: "Kết nối trường học với chương trình nâng cao nhận thức môi trường."
    },
    {
        name: "Battery Circular Lab",
        logo: "BC",
        field: "Nghiên cứu tái chế",
        code: "BCL-3902",
        members: 318,
        level: "Research Partner",
        city: "Đà Nẵng",
        summary: "Phân tích vòng đời pin và hỗ trợ tiêu chuẩn thu hồi an toàn."
    },
    {
        name: "Saigon Retail Alliance",
        logo: "SR",
        field: "Thương mại xanh",
        code: "SRA-7721",
        members: 145,
        level: "Verified Network",
        city: "TP. Hồ Chí Minh",
        summary: "Liên minh bán lẻ triển khai chiến dịch pin sạch cho khách hàng thân thiết."
    }
];

const mockUserMetrics = [
    { label: "Pin đã đóng góp", value: "186", detail: "+24 tháng này", icon: "battery", tone: "success" },
    { label: "CO₂ reduction", value: "42.8 kg", detail: "Tương đương 5 cây xanh/tháng", icon: "earth", tone: "blue" },
    { label: "Sustainability points", value: "12,480", detail: "+1,260 từ chiến dịch", icon: "points", tone: "amber" },
    { label: "Recycling streak", value: "7 ngày", detail: "Chuỗi đóng góp đang hoạt động", icon: "streak", tone: "success" }
];

const mockActivities = [
    {
        title: "Tham gia GreenLoop Vietnam",
        copy: "Mã doanh nghiệp GLV-2048 đã được xác thực cho tài khoản của bạn.",
        time: "Hôm nay",
        icon: "organization"
    },
    {
        title: "Tải PinSwap Mobile 2.8.4",
        copy: "Thiết bị Android mới đã được thêm vào hồ sơ sustainability.",
        time: "Hôm qua",
        icon: "download"
    },
    {
        title: "Đạt huy hiệu Circular Starter",
        copy: "Hoàn thành milestone 150 pin đóng góp trong hệ sinh thái.",
        time: "2 ngày trước",
        icon: "recycle"
    },
    {
        title: "Cập nhật Green Score",
        copy: "Điểm xanh tăng 48 nhờ hoạt động cộng đồng và chuỗi 7 ngày.",
        time: "Tuần này",
        icon: "leaf"
    }
];

const enterpriseTypes = [
    { name: "Công nghệ", icon: "chart", description: "SaaS, climate-tech, dữ liệu tái chế và vận hành số." },
    { name: "Giáo dục", icon: "leaf", description: "Trường học, trung tâm đào tạo và cộng đồng học sinh xanh." },
    { name: "Thương mại", icon: "organization", description: "Bán lẻ, chuỗi cửa hàng và chương trình khách hàng bền vững." },
    { name: "Tài chính", icon: "points", description: "ESG reporting, green finance và chương trình tác động xã hội." },
    { name: "Y tế", icon: "earth", description: "Bệnh viện, phòng khám và quản lý vật tư có trách nhiệm." },
    { name: "Startup", icon: "streak", description: "Đội nhóm nhỏ thử nghiệm sáng kiến circular economy." }
];

const mockBusiness = {
    name: "GreenLoop Vietnam",
    initials: "GL",
    type: "Công nghệ",
    status: "Verified enterprise",
    contact: "impact@greenloop.vn",
    phone: "+84 28 7300 1845",
    address: "12 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh",
    size: "51-200 nhân sự",
    description: "Nền tảng dữ liệu hỗ trợ doanh nghiệp đo lường và kích hoạt chiến dịch tái chế pin theo tiêu chuẩn ESG.",
    metrics: [
        { label: "Thành viên", value: "1,240", detail: "+86 trong 30 ngày", icon: "users", tone: "success" },
        { label: "Pin ghi nhận", value: "48.6K", detail: "Từ 18 chiến dịch", icon: "battery", tone: "blue" },
        { label: "CO₂ avoided", value: "8.4 tấn", detail: "+12% so với tháng trước", icon: "earth", tone: "success" },
        { label: "ESG contribution", value: "94%", detail: "Dữ liệu sẵn sàng báo cáo", icon: "chart", tone: "amber" }
    ]
};

const mockMembers = [
    { name: "Minh Trần", email: "minh.tran@greenloop.vn", initials: "MT", role: "Owner", status: "Active", joined: "12/03/2026" },
    { name: "An Phạm", email: "an.pham@greenloop.vn", initials: "AP", role: "Sustainability Lead", status: "Active", joined: "18/03/2026" },
    { name: "Hà Lê", email: "ha.le@greenloop.vn", initials: "HL", role: "Campaign Manager", status: "Active", joined: "02/04/2026" },
    { name: "Quang Võ", email: "quang.vo@greenloop.vn", initials: "QV", role: "Data Analyst", status: "Pending", joined: "24/04/2026" },
    { name: "Vy Đặng", email: "vy.dang@greenloop.vn", initials: "VD", role: "Member", status: "Active", joined: "25/04/2026" }
];

const mockCampaigns = [
    {
        name: "Battery Week 2026",
        participants: 820,
        impact: "12,400 pin ghi nhận",
        progress: 78,
        summary: "Chiến dịch cộng đồng cho văn phòng, trường học và cửa hàng đối tác."
    },
    {
        name: "Office Green Sprint",
        participants: 214,
        impact: "1.8 tấn CO₂ avoided",
        progress: 62,
        summary: "Thử thách 30 ngày giúp nhân viên xây dựng thói quen phân loại pin."
    },
    {
        name: "Campus Circular Drive",
        participants: 540,
        impact: "18 trường tham gia",
        progress: 89,
        summary: "Kết nối các câu lạc bộ môi trường với bảng xếp hạng tác động."
    }
];

const mockBusinessActivities = [
    {
        title: "Campaign progress updated",
        copy: "Battery Week 2026 đạt 78% mục tiêu với 820 người tham gia.",
        time: "Hôm nay",
        icon: "chart"
    },
    {
        title: "Thành viên mới đang chờ duyệt",
        copy: "Quang Võ đã gửi yêu cầu tham gia nhóm Data Analyst.",
        time: "Hôm qua",
        icon: "users"
    },
    {
        title: "ESG data package sẵn sàng",
        copy: "Báo cáo tháng 04/2026 đã đủ dữ liệu sustainability metrics.",
        time: "2 ngày trước",
        icon: "earth"
    }
];

