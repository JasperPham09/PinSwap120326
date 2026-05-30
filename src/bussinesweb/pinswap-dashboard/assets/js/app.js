(function () {
    const h = React.createElement;
    const { useEffect, useMemo, useState } = React;

    function Icon({ name, className }) {
        return h("span", {
            className,
            dangerouslySetInnerHTML: { __html: icons[name] || "" }
        });
    }

    function App() {
        const [authReady, setAuthReady] = useState(false);
        const [user, setUser] = useState(null);

        useEffect(() => {
            const unsubscribe = auth.onAuthStateChanged((currentUser) => {
                setUser(currentUser);
                setAuthReady(true);
            });
            return unsubscribe;
        }, []);

        if (!authReady) return h("div", { className: "auth-loading" }, "Đang kiểm tra phiên đăng nhập...");
        if (!user) return h(LoginScreen);
        return h(DashboardApp, { user });
    }

    function LoginScreen() {
        const [email, setEmail] = useState("");
        const [password, setPassword] = useState("");
        const [error, setError] = useState("");
        const [loading, setLoading] = useState(false);
        const [loginStats, setLoginStats] = useState({ co2: "8.4t", batteries: "48.6K", partners: 24 });

        useEffect(() => {
            if (typeof firestore === "undefined") return;

            const unsub1 = firestore.collection("businessRegistrations").onSnapshot(snap => {
                setLoginStats(p => ({ ...p, partners: snap.size }));
            });

            let reqCount = 0;
            let manualCount = 0;
            const updateStats = () => {
                const total = reqCount + manualCount;
                if (total > 0) {
                    setLoginStats(p => ({ 
                        ...p, 
                        batteries: total >= 1000 ? (total/1000).toFixed(1) + "K" : total.toString(),
                        co2: ((total * 0.23) / 1000).toFixed(1) + "t"
                    }));
                }
            };

            const unsub2 = firestore.collection("requests").onSnapshot(snap => {
                reqCount = snap.docs.reduce((sum, doc) => sum + (parseInt(doc.data().pinCount) || 0), 0);
                updateStats();
            });

            const unsub3 = firestore.collection("thu_gom_pin").onSnapshot(snap => {
                manualCount = snap.docs.reduce((sum, doc) => sum + (parseInt(doc.data().qty) || 0), 0);
                updateStats();
            });

            return () => { unsub1(); unsub2(); unsub3(); };
        }, []);

        async function handleSubmit(event) {
            event.preventDefault();
            setError("");
            setLoading(true);

            try {
                await auth.signInWithEmailAndPassword(email.trim(), password);
            } catch (err) {
                setError("Sai email hoặc mật khẩu. Vui lòng kiểm tra lại tài khoản Firebase.");
            } finally {
                setLoading(false);
            }
        }

        return h("main", { className: "auth-shell" },
            h("section", { className: "auth-visual" },
                h("a", { className: "brand", href: "#", "aria-label": "PinSwap Dashboard" },
                    h("div", { className: "brand-mark", "aria-hidden": "true" }, h(Icon, { name: "battery" })),
                    h("div", { className: "brand-copy" },
                        h("p", { className: "brand-title" }, "PinSwap"),
                        h("span", { className: "brand-subtitle" }, "Eco-tech workspace")
                    )
                ),
                h("div", { className: "auth-copy" },
                    // h("span", { className: "hero-eyebrow" }, h(Icon, { name: "leaf" }), " Firebase secured portal"),
                    h("h1", null, "Đăng nhập để quản lý tác động môi trường."),
                    h("p", null, "Dashboard PinSwap kết nối tài khoản người dùng, doanh nghiệp xanh, ứng dụng mobile và các chỉ số sustainability trong một workspace hiện đại.")
                ),
                h("div", { className: "grid grid-3" },
                    h("div", { className: "metric-card" },
                        h("div", { className: "metric-icon" }, h(Icon, { name: "earth" })),
                        h("div", null, h("div", { className: "metric-value" }, loginStats.co2), h("div", { className: "metric-label" }, "CO₂ avoided"))
                    ),
                    h("div", { className: "metric-card" },
                        h("div", { className: "metric-icon blue" }, h(Icon, { name: "battery" })),
                        h("div", null, h("div", { className: "metric-value" }, loginStats.batteries), h("div", { className: "metric-label" }, "Batteries tracked"))
                    ),
                    h("div", { className: "metric-card" },
                        h("div", { className: "metric-icon amber" }, h(Icon, { name: "organization" })),
                        h("div", null, h("div", { className: "metric-value" }, loginStats.partners), h("div", { className: "metric-label" }, "Eco partners"))
                    )
                )
            ),
            h("section", { className: "auth-panel-wrap" },
                h("div", { className: "auth-panel" },
                    h("h2", null, "Đăng nhập"),
                    // h("p", null, "Sử dụng tài khoản Firebase trong thư mục admin để truy cập dashboard."),
                    h("form", { className: "auth-form", onSubmit: handleSubmit },
                        h("div", { className: "field" },
                            h("label", { htmlFor: "email" }, "Email"),
                            h("input", {
                                className: "input",
                                id: "email",
                                type: "email",
                                autoComplete: "email",
                                placeholder: "name@email.com",
                                value: email,
                                onChange: (event) => setEmail(event.target.value),
                                required: true
                            })
                        ),
                        h("div", { className: "field" },
                            h("label", { htmlFor: "password" }, "Mật khẩu"),
                            h("input", {
                                className: "input",
                                id: "password",
                                type: "password",
                                autoComplete: "current-password",
                                placeholder: "Nhập mật khẩu",
                                value: password,
                                onChange: (event) => setPassword(event.target.value),
                                required: true
                            })
                        ),
                        h("div", { className: "auth-error", role: "alert" }, error),
                        h("button", { className: "btn btn-primary", type: "submit", disabled: loading },
                            loading ? "Đang đăng nhập..." : "Đăng nhập Firebase"
                        )
                    ),
                    h("div", { className: "auth-note" }, "Mật khẩu test không được lưu trong source. Bạn nhập credential đã cung cấp để kiểm tra.")
                )
            )
        );
    }

    function DashboardApp({ user }) {
        const [activeNav, setActiveNav] = useState("dashboard");
        const [sidebarOpen, setSidebarOpen] = useState(false);
        const [toasts, setToasts] = useState([]);
        const [joinedOrg, setJoinedOrg] = useState(null);
        const [joinedOrgs, setJoinedOrgs] = useState([]);
        const [joinedOrgsLoading, setJoinedOrgsLoading] = useState(true);
        const [orgQuery, setOrgQuery] = useState("");
        const [businessModalOpen, setBusinessModalOpen] = useState(false);
        const [registeredBusiness, setRegisteredBusiness] = useState(null);
        const [firebaseBusinesses, setFirebaseBusinesses] = useState([]);
        const [businessesLoading, setBusinessesLoading] = useState(true);
        const [globalStats, setGlobalStats] = useState({ batteries: 0, co2: 0, points: 0, activities: [] });
        const [preferences, setPreferences] = useState({
            campaignAlerts: true,
            monthlyReport: true,
            appSync: true
        });

        const togglePreference = async (key) => {
            const newValue = !preferences[key];
            setPreferences(prev => ({ ...prev, [key]: newValue }));
            showToast("success", "Đã lưu cài đặt", "Tùy chọn của bạn đã được cập nhật.");
            if (typeof firestore !== "undefined" && user?.uid) {
                 try {
                     await firestore.collection("userProfiles").doc(user.uid).set({
                         preferences: { [key]: newValue }
                     }, { merge: true });
                 } catch (e) {
                     console.error("Lỗi khi lưu preferences:", e);
                 }
            }
        };

        // Load profile & preferences
        useEffect(() => {
            if (typeof firestore === "undefined" || !user?.uid) return;
            const unsub = firestore.collection("userProfiles").doc(user.uid).onSnapshot(doc => {
                if (doc.exists) {
                    const data = doc.data();
                    if (data.preferences) setPreferences(prev => ({ ...prev, ...data.preferences }));
                }
            });
            return unsub;
        }, [user?.uid]);

        const filteredOrganizations = useMemo(() => {
            const keyword = orgQuery.trim().toLowerCase();
            const sourceOrgs = firebaseBusinesses.length > 0 ? firebaseBusinesses : mockOrganizations;
            if (!keyword) return sourceOrgs;
            return sourceOrgs.filter((org) => [
                org.orgName || org.name,
                org.orgType || org.field,
                org.address || org.city,
                org.enterpriseCode || org.code
            ].join(" ").toLowerCase().includes(keyword));
        }, [orgQuery, firebaseBusinesses]);

        useEffect(() => {
            if (typeof firestore === "undefined" || !user?.uid) {
                setBusinessesLoading(false);
                return undefined;
            }

            setBusinessesLoading(true);
            const unsubscribe = firestore
                .collection("businessRegistrations")
                .onSnapshot((snapshot) => {
                    const businesses = snapshot.docs
                        .map((doc) => ({ id: doc.id, ...doc.data() }))
                        .sort((a, b) => getTimestampMillis(b.createdAt) - getTimestampMillis(a.createdAt));
                    setFirebaseBusinesses(businesses);
                    setBusinessesLoading(false);
                }, (error) => {
                    console.error(error);
                    setBusinessesLoading(false);
                    showToast("error", "Không tải được doanh nghiệp", "Firestore chưa cho phép đọc danh sách đăng ký.");
                });

            return unsubscribe;
        }, [user?.uid]);

        useEffect(() => {
            if (typeof firestore === "undefined" || !user?.uid) {
                setJoinedOrgsLoading(false);
                return undefined;
            }

            setJoinedOrgsLoading(true);
            const unsubscribe = firestore
                .collection("userMemberships")
                .where("uid", "==", user.uid)
                .onSnapshot((snapshot) => {
                    const memberships = snapshot.docs
                        .map((doc) => ({ docId: doc.id, ...doc.data() }))
                        .sort((a, b) => getTimestampMillis(b.joinedAt) - getTimestampMillis(a.joinedAt));
                    setJoinedOrgs(memberships);
                    setJoinedOrgsLoading(false);
                }, (error) => {
                    console.error("Lỗi khi tải doanh nghiệp đã tham gia:", error);
                    setJoinedOrgsLoading(false);
                });

            return unsubscribe;
        }, [user?.uid]);

        // Fetch global stats
        useEffect(() => {
            if (typeof firestore === "undefined") return undefined;

            let reqCount = 0;
            let manualCount = 0;
            
            const updateStats = () => {
                const total = reqCount + manualCount;
                setGlobalStats(prev => ({
                    ...prev,
                    batteries: total,
                    co2: (total * 0.23).toFixed(1),
                    points: total * 67
                }));
            };

            const unsub1 = firestore.collection("requests").onSnapshot(snap => {
                reqCount = snap.docs.reduce((sum, doc) => sum + (parseInt(doc.data().pinCount) || 0), 0);
                updateStats();
            });

            const unsub2 = firestore.collection("thu_gom_pin").onSnapshot(snap => {
                manualCount = snap.docs.reduce((sum, doc) => sum + (parseInt(doc.data().qty) || 0), 0);
                updateStats();
            });

            const unsub3 = firestore.collection("userMemberships").orderBy("joinedAt", "desc").limit(5).onSnapshot(snap => {
                 const recentActivities = snap.docs.map(doc => ({
                     title: `Tham gia ${doc.data().orgName || "tổ chức"}`,
                     copy: `Thành viên mới gia nhập hệ sinh thái PinSwap.`,
                     time: formatFirestoreDate(doc.data().joinedAt),
                     icon: "organization"
                 }));
                 setGlobalStats(prev => ({ ...prev, activities: recentActivities.length > 0 ? recentActivities : mockActivities }));
            });

            return () => { unsub1(); unsub2(); unsub3(); };
        }, []);

        function showToast(type, title, message) {
            const id = Date.now() + Math.random();
            setToasts((items) => [...items, { id, type, title, message }]);
            window.setTimeout(() => {
                setToasts((items) => items.filter((item) => item.id !== id));
            }, 4200);
        }

        function setNav(key) {
            setActiveNav(key);
            setSidebarOpen(false);
            window.setTimeout(() => {
                const target = document.querySelector(`[data-section="${key}"], #${key}`);
                if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 20);
        }

        function openBusinessRegistration() {
            setSidebarOpen(false);
            setBusinessModalOpen(true);
        }

        async function registerBusiness(data) {
            if (typeof firestore === "undefined") {
                showToast("error", "Firestore chưa sẵn sàng", "Không thể kết nối Firestore. Vui lòng tải lại trang và thử lại.");
                return false;
            }

            try {
                const enterpriseCode = generateEnterpriseCode(data.orgName);
                const payload = {
                    ...data,
                    enterpriseCode,
                    ownerUid: user.uid,
                    ownerEmail: user.email || "",
                    status: "pending",
                    source: "pinswap-dashboard",
                    createdAt: firebase.firestore.FieldValue.serverTimestamp()
                };
                const docRef = await firestore.collection("businessRegistrations").add(payload);
                setRegisteredBusiness({ ...data, enterpriseCode, id: docRef.id, status: "pending" });
                setBusinessModalOpen(false);
                showToast("success", "Đăng ký doanh nghiệp thành công", `${data.orgName} đã được lưu vào Firestore.`);
                return true;
            } catch (error) {
                console.error(error);
                showToast("error", "Không lưu được đăng ký", "Firestore từ chối ghi dữ liệu hoặc kết nối đang gặp lỗi.");
                return false;
            }
        }

        async function joinEnterprise(code) {
            let normalized = (code || "").trim().toUpperCase();
            normalized = normalized.replace(/[_.]+/g, "-");
            
            if (!normalized) {
                showToast("error", "Thiếu mã doanh nghiệp", "Vui lòng nhập mã hoặc chọn một tổ chức mẫu.");
                return;
            }

            // Check if already joined
            const alreadyJoined = joinedOrgs.some((m) => m.enterpriseCode === normalized);
            if (alreadyJoined) {
                showToast("error", "Đã tham gia", `Bạn đã là thành viên của tổ chức có mã ${normalized}.`);
                return;
            }

            if (typeof firestore !== "undefined") {
                try {
                    const querySnapshot = await firestore.collection("businessRegistrations")
                        .where("enterpriseCode", "==", normalized)
                        .get();

                    if (!querySnapshot.empty) {
                        const orgDoc = querySnapshot.docs[0];
                        const organization = { id: orgDoc.id, ...orgDoc.data() };

                        // Save membership to Firestore
                        await firestore.collection("userMemberships").add({
                            uid: user.uid,
                            email: user.email || "",
                            enterpriseCode: organization.enterpriseCode,
                            orgName: organization.orgName || organization.name || "Không tên",
                            orgType: organization.orgType || organization.field || "",
                            orgId: orgDoc.id,
                            source: "firebase",
                            joinedAt: firebase.firestore.FieldValue.serverTimestamp()
                        });

                        setJoinedOrg({ name: organization.orgName, code: organization.enterpriseCode, ...organization });
                        showToast("success", "Tham gia thành công", `${organization.orgName} đã được thêm vào hồ sơ.`);
                        return;
                    }
                } catch (error) {
                    console.error("Lỗi khi tìm doanh nghiệp trên Firebase:", error);
                    showToast("error", "Lỗi Firebase", "Truy vấn thất bại: " + error.message);
                    return;
                }
            }

            const organization = mockOrganizations.find((org) => org.code === normalized);
            if (!organization) {
                showToast("error", "Không tìm thấy tổ chức", `Mã ${normalized} chưa khớp với dữ liệu.`);
                return;
            }

            // Save mock membership to Firestore if available
            if (typeof firestore !== "undefined") {
                try {
                    await firestore.collection("userMemberships").add({
                        uid: user.uid,
                        email: user.email || "",
                        enterpriseCode: organization.code,
                        orgName: organization.name,
                        orgType: organization.field || "",
                        orgId: "",
                        source: "mock",
                        city: organization.city || "",
                        level: organization.level || "",
                        members: organization.members || 0,
                        joinedAt: firebase.firestore.FieldValue.serverTimestamp()
                    });
                } catch (err) {
                    console.error("Không lưu được membership mock:", err);
                }
            }

            setJoinedOrg(organization);
            showToast("success", "Tham gia thành công", `${organization.name} đã được thêm vào hồ sơ.`);
        }

        async function leaveEnterprise(membership) {
            if (typeof firestore !== "undefined" && membership.docId) {
                try {
                    await firestore.collection("userMemberships").doc(membership.docId).delete();
                    showToast("success", "Đã rời tổ chức", `Bạn đã rời khỏi ${membership.orgName}.`);
                } catch (error) {
                    console.error("Lỗi khi rời tổ chức:", error);
                    showToast("error", "Không thể rời tổ chức", "Firestore từ chối xóa dữ liệu.");
                }
            } else {
                setJoinedOrgs((prev) => prev.filter((m) => m.docId !== membership.docId));
                showToast("success", "Đã rời tổ chức", `Bạn đã rời khỏi ${membership.orgName}.`);
            }
        }

        const appShellClass = sidebarOpen ? "app-shell sidebar-open" : "app-shell";
        const currentProfile = user.email || mockUser.name;

        return h(React.Fragment, null,
            h("div", { className: appShellClass },
                h(Sidebar, {
                    activeNav,
                    onNav: setNav,
                    onBusiness: openBusinessRegistration
                }),
                h("div", { className: "sidebar-overlay", onClick: () => setSidebarOpen(false) }),
                h("div", { className: "main-shell" },
                    h(Topbar, {
                        activeNav,
                        currentProfile,
                        searchQuery: orgQuery,
                        onSearchChange: (val) => {
                            setOrgQuery(val);
                            if (val && activeNav !== "organizations") setNav("organizations");
                        },
                        onToggleSidebar: () => setSidebarOpen((value) => !value),
                        onNotify: () => showToast("success", "Hệ thống hoạt động tốt", "Dữ liệu đang được đồng bộ realtime với Firebase."),
                        onSignOut: () => auth.signOut()
                    }),
                    h("main", { className: "content", tabIndex: "-1" },
                        h(UserDashboard, {
                            user,
                            joinedOrg,
                            joinedOrgs,
                            joinedOrgsLoading,
                            orgQuery,
                            filteredOrganizations,
                            setOrgQuery,
                            setNav,
                            joinEnterprise,
                            leaveEnterprise,
                            openBusinessRegistration,
                            registeredBusiness,
                            firebaseBusinesses,
                            businessesLoading,
                            showToast,
                            globalStats,
                            preferences,
                            togglePreference
                        })
                    )
                )
            ),
            businessModalOpen ? h(BusinessRegistrationModal, {
                onClose: () => setBusinessModalOpen(false),
                onSubmit: registerBusiness
            }) : null,
            h(ToastContainer, { toasts, onClose: (id) => setToasts((items) => items.filter((item) => item.id !== id)) })
        );
    }

    function Sidebar({ activeNav, onNav, onBusiness }) {
        return h("aside", { className: "sidebar", "aria-label": "Điều hướng PinSwap" },
            h("a", { className: "brand", href: "#dashboard", "aria-label": "PinSwap Dashboard" },
                h("div", { className: "brand-mark", "aria-hidden": "true" }, h(Icon, { name: "battery" })),
                h("div", { className: "brand-copy" },
                    h("p", { className: "brand-title" }, "PinSwap"),
                    h("span", { className: "brand-subtitle" }, "Eco-tech workspace")
                )
            ),
            h("div", { className: "sidebar-scroll" },
                // h("div", { className: "sidebar-label" }, "Tài khoản"),
                // h("div", { className: "role-switch", "aria-label": "Chuyển loại tài khoản" },
                //     h("button", { className: "role-button active", type: "button", "aria-pressed": "true" },
                //         h(Icon, { name: "user" }),
                //         h("span", { className: "role-text" }, "Người dùng")
                //     ),
                //     h("button", { className: "role-button", type: "button", onClick: () => window.location.href = "PinSwap_v5.html" },
                //         h(Icon, { name: "business" }),
                //         h("span", { className: "role-text" }, "Doanh nghiệp")
                //     )
                // ),
                h("div", { className: "sidebar-label" }, "Workspace"),
                h("nav", { className: "nav-list", "aria-label": "Điều hướng dashboard" },
                    navItems.map((item) => h("button", {
                        key: item.key,
                        className: `nav-button ${activeNav === item.key ? "active" : ""}`,
                        type: "button",
                        "aria-current": activeNav === item.key ? "page" : "false",
                        onClick: () => onNav(item.key)
                    }, h(Icon, { name: item.icon }), h("span", { className: "nav-text" }, item.label)))
                )
            ),
            h("div", { className: "sidebar-footer" },
                h("strong", null, "Climate contribution live"),
                h("span", null, "Đồng bộ tác động môi trường từ mobile app và chiến dịch cộng đồng.")
            )
        );
    }

    function Topbar({ activeNav, currentProfile, searchQuery, onSearchChange, onToggleSidebar, onNotify, onSignOut }) {
        const active = navItems.find((item) => item.key === activeNav);

        return h("header", { className: "topbar" },
            h("div", { className: "topbar-left" },
                h("button", { className: "icon-button sidebar-toggle", type: "button", "aria-label": "Mở hoặc thu gọn sidebar", onClick: onToggleSidebar },
                    h(Icon, { name: "dashboard" })
                ),
                h("div", null,
                    h("div", { className: "page-kicker" }, "Eco-community dashboard"),
                    h("h1", { className: "page-title" }, `User Sustainability Portal / ${active ? active.label : "Dashboard"}`)
                )
            ),
            h("div", { className: "topbar-actions" },
                h("label", { className: "search-box", "aria-label": "Tìm kiếm tổ chức" },
                    h(Icon, { name: "dashboard" }),
                    h("input", { 
                        type: "search", 
                        placeholder: "Tìm tổ chức, chiến dịch...",
                        value: searchQuery || "",
                        onChange: (e) => onSearchChange(e.target.value)
                    })
                ),
                h("button", { className: "icon-button", type: "button", "aria-label": "Thông báo", onClick: onNotify },
                    h(Icon, { name: "activity" })
                ),
                h("button", { className: "btn btn-secondary", type: "button", onClick: onSignOut }, "Đăng xuất"),
                h("div", { className: "profile-pill", "aria-label": "Hồ sơ hiện tại" },
                    h("div", { className: "mini-avatar" }, makeInitials(currentProfile)),
                    h("span", null, currentProfile)
                )
            )
        );
    }

    function UserDashboard(props) {
        const {
            user,
            joinedOrg,
            joinedOrgs,
            joinedOrgsLoading,
            orgQuery,
            filteredOrganizations,
            setOrgQuery,
            setNav,
            joinEnterprise,
            leaveEnterprise,
            openBusinessRegistration,
            registeredBusiness,
            firebaseBusinesses,
            businessesLoading,
            showToast,
            globalStats,
            preferences,
            togglePreference
        } = props;
        const [enterpriseCode, setEnterpriseCode] = useState("");
        const displayName = user.displayName || mockUser.name;
        
        // Computed User Metrics
        const dynamicMetrics = [
            { label: "Pin toàn hệ thống", value: globalStats.batteries.toLocaleString("vi-VN"), detail: "Dữ liệu realtime", icon: "battery", tone: "success" },
            { label: "CO₂ reduction", value: `${globalStats.co2} kg`, detail: "Ước tính toàn mạng lưới", icon: "earth", tone: "blue" },
            { label: "Sustainability points", value: globalStats.points.toLocaleString("vi-VN"), detail: "Tổng điểm quy đổi", icon: "points", tone: "amber" },
            { label: "Tổ chức tham gia", value: joinedOrgs.length.toString(), detail: "Hồ sơ của bạn", icon: "organization", tone: "success" }
        ];

        const greenScore = Math.floor(globalStats.batteries * 0.5 + joinedOrgs.length * 50);
        const scoreProgress = Math.min(greenScore / 2000 * 100, 100);

        return h(React.Fragment, null,
            h("section", { className: "workspace-hero", id: "dashboard", "data-section": "dashboard" },
                h("div", null,
                    h("span", { className: "hero-eyebrow" }, h(Icon, { name: "leaf" }), " Firebase authenticated"),
                    h("h2", { className: "hero-title" }, "Quản lý tài khoản và đóng góp môi trường của bạn."),
                    h("p", { className: "hero-copy" }, "PinSwap web portal giúp bạn theo dõi Green Score, tham gia doanh nghiệp/tổ chức và tải ứng dụng mobile để xử lý các luồng thu gom thực tế.")
                ),
                h("div", { className: "hero-actions" },
                    h("button", { className: "btn btn-primary", type: "button", onClick: () => setNav("downloads") }, h(Icon, { name: "download" }), " Tải ứng dụng"),
                    h("button", { className: "btn btn-secondary", type: "button", onClick: openBusinessRegistration }, h(Icon, { name: "business" }), " Đăng ký doanh nghiệp")
                )
            ),
            h("section", { className: "section grid grid-2", "aria-label": "Tổng quan tài khoản" },
                h("div", { className: "card account-card" },
                    h("div", { className: "avatar" }, makeInitials(displayName)),
                    h("div", null,
                        h("h3", null, displayName),
                        h("div", { className: "account-meta" }, `${mockUser.role} · ${user.email || mockUser.location}`),
                        h("div", { className: "badge-row" },
                            h(Badge, { tone: "success", icon: "check", label: "Firebase authenticated" }),
                            h(Badge, { tone: "blue", label: mockUser.level }),
                            h(Badge, { label: mockUser.joined })
                        ),
                        h("div", { className: "badge-row" }, mockUser.badges.map((badge) => h(Badge, { key: badge, label: badge })))
                    )
                ),
                h("div", { className: "card score-card" },
                    h("div", { className: "card-head" },
                        h("div", null,
                            h("h3", { className: "card-title" }, "Green Score"),
                            h("p", { className: "card-copy" }, "Điểm tổng hợp từ hoạt động app, chiến dịch và cộng đồng.")
                        ),
                        h(Badge, { tone: "success", label: "Realtime" })
                    ),
                    h("div", null,
                        h("div", { className: "score-value" }, greenScore.toLocaleString("vi-VN")),
                        h("div", { className: "score-line", "aria-label": "Tiến độ Green Score" },
                            h("span", { style: { "--value": `${scoreProgress}%` } })
                        )
                    )
                )
            ),
            h(ImpactSection, { metrics: dynamicMetrics }),
            h(DownloadSection, { showToast }),
            h("section", { className: "section", id: "organizations", "data-section": "organizations" },
                h(SectionHeader, {
                    title: "Tham gia doanh nghiệp",
                    subtitle: "Nhập mã doanh nghiệp để tham gia tổ chức, hoặc đăng ký doanh nghiệp mới."
                }),
                h("div", { className: "join-panel" },
                    h("div", { className: "card" },
                        h("form", {
                            className: "join-form",
                            onSubmit: (event) => {
                                event.preventDefault();
                                joinEnterprise(enterpriseCode);
                            }
                        },
                            h("div", { className: "field" },
                                h("label", { htmlFor: "enterpriseCode" }, "Mã doanh nghiệp"),
                                h("input", {
                                    className: "input",
                                    id: "enterpriseCode",
                                    type: "text",
                                    placeholder: "Ví dụ: GLV-2048",
                                    value: enterpriseCode,
                                    onChange: (event) => setEnterpriseCode(event.target.value)
                                })
                            ),
                            h("button", { className: "btn btn-primary", type: "submit" }, h(Icon, { name: "plus" }), " Tham gia tổ chức"),
                            h("button", { className: "btn btn-secondary", type: "button", onClick: openBusinessRegistration }, "Đăng ký doanh nghiệp"),
                            joinedOrg
                                ? h(Badge, { tone: "success", icon: "check", label: `Đã tham gia ${joinedOrg.name}` })
                                : registeredBusiness
                                    ? h(Badge, { tone: "success", icon: "check", label: `Đã đăng ký ${registeredBusiness.orgName}` })
                                : h("p", { className: "card-copy" }, "Mã mẫu: GLV-2048, ESN-1187, BCL-3902, SRA-7721.")
                        )
                    ),
                    h("div", null,
                        h("div", { className: "field field-spaced" },
                            h("label", { htmlFor: "orgSearch" }, "Tìm doanh nghiệp mẫu"),
                            h("input", {
                                className: "input",
                                id: "orgSearch",
                                type: "search",
                                placeholder: "Tìm theo tên, lĩnh vực hoặc thành phố",
                                value: orgQuery,
                                onChange: (event) => setOrgQuery(event.target.value)
                            })
                        ),
                        h("div", { className: "organization-list" },
                            filteredOrganizations.length
                                ? filteredOrganizations.map((org) => h(OrganizationCard, { key: org.code, org, onJoin: joinEnterprise }))
                                : h(EmptyState, { icon: "organization", title: "Không tìm thấy doanh nghiệp", text: "Thử tìm bằng tên, lĩnh vực, thành phố hoặc nhập trực tiếp mã doanh nghiệp." })
                        )
                    )
                )
            ),
            h(JoinedOrganizationsSection, {
                memberships: joinedOrgs,
                loading: joinedOrgsLoading,
                onLeave: leaveEnterprise
            }),
            h(RegisteredBusinessesSection, {
                businesses: firebaseBusinesses,
                loading: businessesLoading,
                onRegister: openBusinessRegistration
            }),
            h(ActivitySection, { activities: globalStats.activities }),
            h(SettingsSection, { preferences, togglePreference })
        );
    }

    function ImpactSection({ metrics }) {
        return h("section", { className: "section", id: "sustainability", "data-section": "sustainability" },
            h(SectionHeader, {
                title: "Environmental Impact",
                subtitle: "Số liệu realtime tổng hợp từ hệ sinh thái PinSwap.",
                action: h(Badge, { tone: "success", label: "Live Data" })
            }),
            h("div", { className: "grid grid-4" },
                (metrics || mockUserMetrics).map((metric) => h(MetricCard, { key: metric.label, metric }))
            )
        );
    }

    function DownloadSection({ showToast }) {
        return h("section", { className: "section", id: "downloads", "data-section": "downloads" },
            h(SectionHeader, {
                title: "Tải ứng dụng",
                subtitle: "Mobile app xử lý thu gom, tracking, scanning và collection flow."
            }),
            h("div", { className: "grid grid-3" },
                mockApps.map((app) => h(AppDownloadCard, { key: app.platform, app, showToast }))
            )
        );
    }

    function ActivitySection({ activities }) {
        return h("section", { className: "section", id: "activity", "data-section": "activity" },
            h(SectionHeader, {
                title: "Activity Timeline",
                subtitle: "Hoạt động mới nhất trong mạng lưới."
            }),
            h("div", { className: "timeline-panel" },
                (activities || mockActivities).map((item, idx) => h("article", { className: "timeline-item", key: idx },
                    h("div", { className: "timeline-dot" }, h(Icon, { name: item.icon })),
                    h("div", null, h("h3", { className: "timeline-title" }, item.title), h("p", { className: "timeline-copy" }, item.copy)),
                    h("time", { className: "timeline-time" }, item.time)
                ))
            )
        );
    }

    function RegisteredBusinessesSection({ businesses, loading, onRegister }) {
        return h("section", { className: "section", id: "registered-businesses", "data-section": "organizations" },
            h(SectionHeader, {
                title: "Doanh nghiệp đã đăng ký",
                subtitle: "Dữ liệu được đọc trực tiếp từ Firestore collection businessRegistrations.",
                action: h("button", { className: "btn btn-secondary", type: "button", onClick: onRegister }, h(Icon, { name: "plus" }), " Đăng ký thêm")
            }),
            loading
                ? h("div", { className: "grid grid-2" },
                    h("div", { className: "skeleton card" }),
                    h("div", { className: "skeleton card" })
                )
                : businesses.length
                    ? h("div", { className: "grid grid-2" }, businesses.map((business) => h(RegisteredBusinessCard, { key: business.id, business })))
                    : h(EmptyState, {
                        icon: "organization",
                        title: "Chưa có doanh nghiệp Firebase",
                        text: "Sau khi bạn đăng ký doanh nghiệp, dữ liệu sẽ xuất hiện ở đây từ Firestore."
                    })
        );
    }

    function JoinedOrganizationsSection({ memberships, loading, onLeave }) {
        return h("section", { className: "section", id: "joined-organizations", "data-section": "organizations" },
            h(SectionHeader, {
                title: "Doanh nghiệp đã tham gia",
                subtitle: "Danh sách các tổ chức và doanh nghiệp mà tài khoản của bạn đã tham gia.",
                action: h("div", { className: "badge-row" },
                    h(Badge, { tone: "blue", label: `${memberships.length} tổ chức` })
                )
            }),
            loading
                ? h("div", { className: "grid grid-3" },
                    h("div", { className: "skeleton card" }),
                    h("div", { className: "skeleton card" }),
                    h("div", { className: "skeleton card" })
                )
                : memberships.length
                    ? h("div", { className: "grid grid-3" }, memberships.map((m) => h(JoinedOrgCard, { key: m.docId, membership: m, onLeave })))
                    : h(EmptyState, {
                        icon: "organization",
                        title: "Chưa tham gia tổ chức nào",
                        text: "Nhập mã doanh nghiệp ở mục trên hoặc chọn từ danh sách để tham gia."
                    })
        );
    }

    function JoinedOrgCard({ membership, onLeave }) {
        const [confirming, setConfirming] = useState(false);
        const joinedDate = formatFirestoreDate(membership.joinedAt);
        const sourceTone = membership.source === "firebase" ? "success" : "blue";
        const sourceLabel = membership.source === "firebase" ? "Firebase" : "Mock data";

        return h("article", { className: "card joined-org-card" },
            h("div", { className: "joined-org-header" },
                h("div", { className: "org-logo" }, makeInitials(membership.orgName || "??")),
                h("span", { className: `badge ${sourceTone}` }, sourceLabel)
            ),
            h("div", { className: "joined-org-body" },
                h("h3", { className: "org-name" }, membership.orgName || "Không tên"),
                h("div", { className: "org-meta" },
                    [membership.orgType, membership.city].filter(Boolean).join(" · ") || "Chưa phân loại"
                ),
                h("div", { className: "badge-row" },
                    h(Badge, { label: membership.enterpriseCode }),
                    membership.level ? h(Badge, { tone: "success", label: membership.level }) : null,
                    h(Badge, { label: `Tham gia ${joinedDate}` })
                ),
                membership.members ? h("div", { className: "org-meta", style: { marginTop: "6px" } }, `${membership.members.toLocaleString("vi-VN")} thành viên`) : null
            ),
            h("div", { className: "joined-org-footer" },
                confirming
                    ? h(React.Fragment, null,
                        h("span", { className: "confirm-text" }, "Xác nhận rời?"),
                        h("button", { className: "btn btn-danger-sm", type: "button", onClick: () => { onLeave(membership); setConfirming(false); } }, "Rời"),
                        h("button", { className: "btn btn-ghost-sm", type: "button", onClick: () => setConfirming(false) }, "Hủy")
                    )
                    : h("button", { className: "btn btn-ghost-sm", type: "button", onClick: () => setConfirming(true) },
                        h(Icon, { name: "close" }), " Rời tổ chức"
                    )
            )
        );
    }

    function RegisteredBusinessCard({ business }) {
        const status = business.status || "pending";
        const statusTone = status === "approved" ? "success" : status === "rejected" ? "amber" : "blue";
        const createdAt = formatFirestoreDate(business.createdAt);

        return h("article", { className: "card organization-card" },
            h("div", { className: "org-logo" }, makeInitials(business.orgName || "DN")),
            h("div", null,
                h("h3", { className: "org-name" }, business.orgName || "Doanh nghiệp chưa đặt tên"),
                h("div", { className: "org-meta" }, `${business.orgType || "Chưa phân loại"} · ${business.companySize || "Chưa có quy mô"} · ${createdAt}`),
                h("p", { className: "card-copy" }, business.description || "Chưa có mô tả."),
                h("div", { className: "badge-row" },
                    h(Badge, { tone: statusTone, label: status }),
                    h(Badge, { label: business.contactEmail || "Chưa có email" }),
                    business.enterpriseCode ? h(Badge, { tone: "success", icon: "check", label: business.enterpriseCode }) : null
                )
            ),
            h("span", { className: "badge success" }, "Firebase")
        );
    }

    function formatFirestoreDate(value) {
        if (!value) return "vừa tạo";
        const date = typeof value.toDate === "function" ? value.toDate() : new Date(value);
        if (Number.isNaN(date.getTime())) return "vừa tạo";
        return date.toLocaleDateString("vi-VN");
    }

    function generateEnterpriseCode(name) {
        if (!name) return `ORG-${Math.floor(1000 + Math.random() * 9000)}`;
        const initials = name
            .split(/\s+/)
            .map(word => word[0])
            .join('')
            .toUpperCase()
            .replace(/[^A-Z]/g, '')
            .substring(0, 3);
        const codePrefix = initials.length > 0 ? initials.padEnd(3, 'X') : 'ORG';
        const randomNum = Math.floor(1000 + Math.random() * 9000);
        return `${codePrefix}-${randomNum}`;
    }

    function SettingsSection({ preferences, togglePreference }) {
        return h("section", { className: "section", id: "settings", "data-section": "settings" },
            h(SectionHeader, {
                title: "Settings & Access",
                subtitle: "Trạng thái thông báo, quyền truy cập và tùy chọn cá nhân được lưu trên Cloud."
            }),
            h("div", { className: "grid grid-2" },
                h("div", { className: "card" },
                    h("div", { className: "card-head" },
                        h("div", null, h("h3", { className: "card-title" }, "Preferences"), h("p", { className: "card-copy" }, "Nhấp vào các huy hiệu để bật/tắt tính năng đồng bộ.")),
                        h(Badge, { tone: "success", label: "Cloud Synced" })
                    ),
                    h("div", { className: "badge-row", style: { marginTop: "1rem" } },
                        h("button", { 
                            className: `badge ${preferences.campaignAlerts ? "blue" : ""}`, 
                            style: { cursor: "pointer", border: "none", fontFamily: "inherit" },
                            onClick: () => togglePreference("campaignAlerts") 
                        }, preferences.campaignAlerts ? "✓ Campaign alerts" : "Campaign alerts"),
                        
                        h("button", { 
                            className: `badge ${preferences.monthlyReport ? "success" : ""}`, 
                            style: { cursor: "pointer", border: "none", fontFamily: "inherit" },
                            onClick: () => togglePreference("monthlyReport") 
                        }, preferences.monthlyReport ? "✓ Monthly report" : "Monthly report"),
                        
                        h("button", { 
                            className: `badge ${preferences.appSync ? "amber" : ""}`, 
                            style: { cursor: "pointer", border: "none", fontFamily: "inherit" },
                            onClick: () => togglePreference("appSync") 
                        }, preferences.appSync ? "✓ App sync" : "App sync")
                    )
                ),
                h(EmptyState, { icon: "check", title: "Không có lời mời đang chờ", text: "Tài khoản của bạn hiện không có yêu cầu hoặc cảnh báo cần xử lý." })
            )
        );
    }

    function BusinessRegistrationModal({ onClose, onSubmit }) {
        const [form, setForm] = useState({
            orgName: "",
            orgType: "",
            description: "",
            contactEmail: "",
            phone: "",
            address: "",
            companySize: ""
        });
        const [submitting, setSubmitting] = useState(false);

        useEffect(() => {
            function handleEscape(event) {
                if (event.key === "Escape") onClose();
            }

            document.addEventListener("keydown", handleEscape);
            return () => document.removeEventListener("keydown", handleEscape);
        }, [onClose]);

        function updateField(field, value) {
            setForm((current) => ({ ...current, [field]: value }));
        }

        async function submitBusiness(event) {
            event.preventDefault();
            setSubmitting(true);
            await onSubmit(form);
            setSubmitting(false);
        }

        return h("div", { className: "modal-backdrop", role: "dialog", "aria-modal": "true", "aria-labelledby": "businessRegisterTitle" },
            h("div", { className: "modal-panel" },
                h("div", { className: "modal-header" },
                    h("div", null,
                        h("h2", { className: "modal-title", id: "businessRegisterTitle" }, "Đăng ký doanh nghiệp"),
                        h("p", { className: "modal-subtitle" }, "Tạo hồ sơ doanh nghiệp/tổ chức để tham gia hệ sinh thái sustainability của PinSwap.")
                    ),
                    h("button", { className: "icon-button", type: "button", "aria-label": "Đóng form đăng ký", onClick: onClose },
                        h(Icon, { name: "close" })
                    )
                ),
                h("div", { className: "modal-body" },
                    h("form", { className: "form-grid", onSubmit: submitBusiness },
                        h("div", { className: "field" },
                            h("label", { htmlFor: "registerOrgName" }, "Tên doanh nghiệp"),
                            h("input", {
                                className: "input",
                                id: "registerOrgName",
                                type: "text",
                                placeholder: "Ví dụ: GreenLoop Vietnam",
                                value: form.orgName,
                                onChange: (event) => updateField("orgName", event.target.value),
                                required: true
                            })
                        ),
                        h("div", { className: "field" },
                            h("label", { htmlFor: "registerOrgType" }, "Loại doanh nghiệp"),
                            h("select", {
                                className: "select",
                                id: "registerOrgType",
                                value: form.orgType,
                                onChange: (event) => updateField("orgType", event.target.value),
                                required: true
                            },
                                h("option", { value: "" }, "Chọn loại doanh nghiệp"),
                                enterpriseTypes.map((type) => h("option", { key: type.name, value: type.name }, type.name))
                            )
                        ),
                        h("div", { className: "field wide" },
                            h("label", { htmlFor: "registerDescription" }, "Mô tả"),
                            h("textarea", {
                                className: "textarea",
                                id: "registerDescription",
                                placeholder: "Mô tả mục tiêu môi trường, chương trình tái chế pin hoặc cộng đồng bạn muốn xây dựng.",
                                value: form.description,
                                onChange: (event) => updateField("description", event.target.value),
                                required: true
                            })
                        ),
                        h("div", { className: "field" },
                            h("label", { htmlFor: "registerEmail" }, "Email liên hệ"),
                            h("input", {
                                className: "input",
                                id: "registerEmail",
                                type: "email",
                                placeholder: "impact@company.vn",
                                value: form.contactEmail,
                                onChange: (event) => updateField("contactEmail", event.target.value),
                                required: true
                            })
                        ),
                        h("div", { className: "field" },
                            h("label", { htmlFor: "registerPhone" }, "Số điện thoại"),
                            h("input", {
                                className: "input",
                                id: "registerPhone",
                                type: "tel",
                                placeholder: "+84 28 7300 1845",
                                value: form.phone,
                                onChange: (event) => updateField("phone", event.target.value),
                                required: true
                            })
                        ),
                        h("div", { className: "field" },
                            h("label", { htmlFor: "registerAddress" }, "Địa chỉ"),
                            h("input", {
                                className: "input",
                                id: "registerAddress",
                                type: "text",
                                placeholder: "Quận 1, TP. Hồ Chí Minh",
                                value: form.address,
                                onChange: (event) => updateField("address", event.target.value),
                                required: true
                            })
                        ),
                        h("div", { className: "field" },
                            h("label", { htmlFor: "registerSize" }, "Quy mô công ty"),
                            h("select", {
                                className: "select",
                                id: "registerSize",
                                value: form.companySize,
                                onChange: (event) => updateField("companySize", event.target.value),
                                required: true
                            },
                                h("option", { value: "" }, "Chọn quy mô"),
                                ["1-10 nhân sự", "11-50 nhân sự", "51-200 nhân sự", "201-500 nhân sự", "500+ nhân sự"].map((size) => h("option", { key: size, value: size }, size))
                            )
                        ),
                        h("div", { className: "wide btn-row" },
                            h("button", { className: "btn btn-primary", type: "submit", disabled: submitting },
                                submitting ? "Đang tạo doanh nghiệp..." : "Tạo doanh nghiệp"
                            ),
                            h("button", { className: "btn btn-secondary", type: "button", onClick: onClose }, "Hủy")
                        )
                    )
                )
            )
        );
    }

    function SectionHeader({ title, subtitle, action }) {
        return h("div", { className: "section-header" },
            h("div", null, h("h2", { className: "section-title" }, title), h("p", { className: "section-subtitle" }, subtitle)),
            action || null
        );
    }

    function MetricCard({ metric }) {
        return h("article", { className: "metric-card" },
            h("div", { className: "metric-top" },
                h("div", { className: `metric-icon ${metric.tone || ""}` }, h(Icon, { name: metric.icon })),
                h("span", { className: "trend" }, metric.detail)
            ),
            h("div", null, h("div", { className: "metric-value" }, metric.value), h("div", { className: "metric-label" }, metric.label))
        );
    }

    function AppDownloadCard({ app, showToast }) {
        return h("article", { className: "card app-card" },
            h("div", { className: "card-head" },
                h("div", { className: `app-icon ${app.tone}` }, h(Icon, { name: app.icon })),
                h(Badge, { label: `v${app.version}` })
            ),
            h("div", null, h("h3", { className: "card-title" }, app.platform), h("p", { className: "release-note" }, app.note)),
            h("div", { className: "meta-grid" },
                h("div", { className: "meta-item" }, h("span", null, "Kích thước"), h("strong", null, app.size)),
                h("div", { className: "meta-item" }, h("span", null, "Cập nhật"), h("strong", null, app.date))
            ),
            h("button", {
                className: "btn btn-primary",
                type: "button",
                onClick: () => showToast("success", "Bắt đầu tải mock", `${app.platform} đã được thêm vào hàng đợi tải xuống.`)
            }, h(Icon, { name: "download" }), " Tải xuống")
        );
    }

    function OrganizationCard({ org, onJoin }) {
        const code = org.enterpriseCode || org.code;
        const name = org.orgName || org.name;
        const field = org.orgType || org.field || "Chưa phân loại";
        const members = org.members || 0;
        
        return h("article", { className: "card organization-card" },
            h("div", { className: "org-logo" }, makeInitials(name)),
            h("div", null,
                h("h3", { className: "org-name" }, name),
                h("div", { className: "org-meta" }, `${field} · ${org.address || org.city || ""} · ${members.toLocaleString("vi-VN")} thành viên`),
                h("p", { className: "card-copy" }, org.description || org.summary || ""),
                h("div", { className: "badge-row" }, h(Badge, { tone: "success", label: org.level || org.status || "Active" }), h(Badge, { label: code }))
            ),
            h("button", { className: "btn btn-secondary", type: "button", onClick: () => onJoin(code) }, "Tham gia")
        );
    }

    function EmptyState({ icon, title, text }) {
        return h("div", { className: "empty-state" }, h(Icon, { name: icon }), h("strong", null, title), h("span", null, text));
    }

    function Badge({ label, tone, icon }) {
        return h("span", { className: `badge ${tone || ""}` }, icon ? h(Icon, { name: icon }) : null, label);
    }

    function ToastContainer({ toasts, onClose }) {
        return h("div", { className: "toast-container", "aria-live": "polite", "aria-atomic": "true" },
            toasts.map((toast) => h("div", { className: `toast ${toast.type}`, key: toast.id },
                h("div", { className: "toast-icon" }, h(Icon, { name: toast.type === "success" ? "check" : "warning" })),
                h("div", null, h("strong", null, toast.title), h("p", null, toast.message)),
                h("button", { className: "toast-close", type: "button", "aria-label": "Đóng thông báo", onClick: () => onClose(toast.id) }, h(Icon, { name: "close" }))
            ))
        );
    }

    function makeInitials(name) {
        return String(name || "PS")
            .split(/[\s@._-]+/)
            .filter(Boolean)
            .slice(0, 2)
            .map((part) => part[0])
            .join("")
            .toUpperCase();
    }

    function getTimestampMillis(value) {
        if (!value) return 0;
        if (typeof value.toMillis === "function") return value.toMillis();
        if (typeof value.toDate === "function") return value.toDate().getTime();
        const date = new Date(value);
        return Number.isNaN(date.getTime()) ? 0 : date.getTime();
    }

    ReactDOM.createRoot(document.getElementById("root")).render(h(App));
})();
