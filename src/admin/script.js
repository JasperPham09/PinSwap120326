// Bước 1: Kiểm tra trạng thái đăng nhập
auth.onAuthStateChanged(user => {
    if (user) {
        initializeApp();
    } else {
        window.location.href = 'login.html';
    }
});

// Bước 2: Gói toàn bộ logic vào hàm chính
function initializeApp() {
    document.getElementById('app-loader').style.display = 'none';
    document.getElementById('app-content').style.display = 'block';

    // --- DOM & EVENT LISTENERS ---
    const logoutBtn = document.getElementById('logout-btn');
    const mainNav = document.getElementById('main-nav');
    const sections = {
        collection: document.getElementById('collection-section'),
        locations: document.getElementById('locations-section'),
        gifts: document.getElementById('gifts-section'),
        posts: document.getElementById('posts-section'),
        users: document.getElementById('users-section')
    };

    if (logoutBtn) logoutBtn.addEventListener('click', () => auth.signOut());

    mainNav.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON') {
            const targetId = e.target.dataset.section;
            mainNav.querySelectorAll('button').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
            Object.values(sections).forEach(sec => sec.classList.remove('active'));
            document.getElementById(targetId).classList.add('active');
        }
    });

    document.querySelectorAll('.close-button').forEach(btn => {
        btn.onclick = () => btn.closest('.modal').style.display = 'none';
    });

    // --- HÀM TẠO GIAO DIỆN ---
    function createTable(sectionEl, title, headers, hasAddBtn = false, btnText = '') {
        let headerHtml = `<h2>${title}</h2>`;
        if (hasAddBtn) {
            headerHtml = `<div style="display: flex; justify-content: space-between; align-items: center;">
                            <h2>${title}</h2>
                            <button id="${sectionEl.id}-add-btn" class="btn-primary">${btnText}</button>
                          </div>`;
        }
        sectionEl.innerHTML = `${headerHtml}<table><thead><tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody></tbody></table>`;
        return sectionEl.querySelector('tbody');
    }

    // --- HÀM GỬI THÔNG BÁO ---
    function sendNotification(userId, title, message) {
        if (!userId) {
            console.error("Không thể gửi thông báo: userId không tồn tại.");
            return;
        }
        firestore.collection('notifications').add({
            userId: userId,
            title: title,
            message: message,
            isRead: false,
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
        }).then(() => {
            console.log(`Thông báo đã được gửi tới user: ${userId}`);
        }).catch(err => {
            console.error("Lỗi khi gửi thông báo: ", err);
        });
    }

    // --- TẢI TẤT CẢ DỮ LIỆU ---
    loadCollectionRequests();
    loadCollectionLocations();
    loadGiftRedeemptions();
    loadPosts();
    loadUsers();

    // --- LOGIC CHO TỪNG MỤC ---

    // 1. QUẢN LÝ THU GOM
    function loadCollectionRequests() {
        const headers = ['Người gửi', 'Địa chỉ', 'Số lượng', 'Loại pin', 'Ngày yêu cầu', 'ID người dùng', 'Trạng thái', 'Hành động'];
        const tbody = createTable(sections.collection, 'Danh sách yêu cầu thu gom', headers);
        firestore.collection('requests').orderBy("createdAt", "desc").onSnapshot(snapshot => {
            tbody.innerHTML = '';
            if (snapshot.empty) {
                tbody.innerHTML = `<tr><td colspan="${headers.length}">Chưa có yêu cầu thu gom nào.</td></tr>`;
                return;
            }
            snapshot.forEach(doc => {
                const request = doc.data();
                const status = request.status || request.trangthai || 'pending';
                const createdAt = request.createdAt ? request.createdAt.toDate().toLocaleDateString('vi-VN') : 'N/A';
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${request.fullName || 'N/A'}</td>
                    <td>${request.address || 'N/A'}</td>
                    <td>${request.pinCount || 'N/A'}</td>
                    <td>${request.pinType || 'N/A'}</td>
                    <td>${createdAt}</td>
                    <td>${request.userId || 'N/A'}</td>
                    <td>${status}</td>
                    <td>
                        <button class="action-button btn-edit-request" data-key="${doc.id}">Sửa</button>
                        <button class="btn-danger btn-delete-request" data-key="${doc.id}">Xóa</button>
                    </td>
                `;
                tbody.appendChild(row);
                row.querySelector('.btn-edit-request').addEventListener('click', () => openRequestModal(doc.id, request));
                row.querySelector('.btn-delete-request').addEventListener('click', () => deleteRequest(doc.id));
            });
        });
    }

    // 2. QUẢN LÝ ĐỊA ĐIỂM
    function loadCollectionLocations() {
        const headers = ['Tên địa điểm', 'Địa chỉ', 'Giờ hoạt động', 'Điện thoại', 'Thông tin', 'Hành động'];
        const tbody = createTable(sections.locations, 'Danh sách địa điểm thu gom cố định', headers, true, 'Thêm địa điểm');
        document.getElementById('locations-section-add-btn').addEventListener('click', () => openLocationModal());

        firestore.collection('locations').orderBy("name", "asc").onSnapshot(snapshot => {
            tbody.innerHTML = '';
            if (snapshot.empty) {
                tbody.innerHTML = `<tr><td colspan="${headers.length}">Chưa có địa điểm nào.</td></tr>`;
                return;
            }
            snapshot.forEach(doc => {
                const location = doc.data();
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${location.name || 'N/A'}</td>
                    <td>${location.address || 'N/A'}</td>
                    <td>${location.hours || 'N/A'}</td>
                    <td>${location.phone || 'Chưa có'}</td>
                    <td title="${location.info || ''}">${location.info ? (location.info.length > 50 ? location.info.substring(0, 50) + '...' : location.info) : 'Chưa có'}</td>
                    <td>
                        <button class="action-button btn-edit-location" data-key="${doc.id}">Sửa</button>
                        <button class="btn-danger btn-delete-location" data-key="${doc.id}">Xóa</button>
                    </td>
                `;
                tbody.appendChild(row);
                row.querySelector('.btn-edit-location').addEventListener('click', () => openLocationModal(doc.id, location));
                row.querySelector('.btn-delete-location').addEventListener('click', () => deleteLocation(doc.id, location.name));
            });
        });
    }

    // 3. QUẢN LÝ ĐỔI QUÀ
    function loadGiftRedeemptions() {
        const headers = ['Tên người dùng', 'Tên quà', 'Điểm trừ', 'Ngày yêu cầu', 'Trạng thái', 'Hành động'];
        const tbody = createTable(sections.gifts, 'Danh sách yêu cầu đổi quà', headers);
        firestore.collection('giftRequests').orderBy("createdAt", "desc").onSnapshot(snapshot => {
            tbody.innerHTML = '';
            if (snapshot.empty) {
                tbody.innerHTML = `<tr><td colspan="${headers.length}">Chưa có yêu cầu đổi quà nào.</td></tr>`;
                return;
            }
            snapshot.forEach(doc => {
                const gift = doc.data();
                const row = document.createElement('tr');
                const createdAt = gift.createdAt ? gift.createdAt.toDate().toLocaleDateString('vi-VN') : 'N/A';
                row.innerHTML = `
                    <td class="gift-user-name-cell" data-user-id="${gift.userId || ''}">Đang tải...</td>
                    <td>${gift.rewardName || 'N/A'}</td>
                    <td>${gift.cost || 0}</td>
                    <td>${createdAt}</td>
                    <td>${gift.status || 'pending'}</td>
                    <td>
                        <button class="action-button btn-approve-gift" data-key="${doc.id}">Xét duyệt</button>
                        <button class="btn-danger btn-delete-gift" data-key="${doc.id}">Xóa</button>
                    </td>
                `;
                tbody.appendChild(row);
                if (gift.userId) {
                    firestore.collection('users').doc(gift.userId).get().then(userDoc => {
                        const userNameCell = row.querySelector(`.gift-user-name-cell[data-user-id="${gift.userId}"]`);
                        if(userNameCell) userNameCell.textContent = userDoc.exists ? (userDoc.data().name || 'Không tìm thấy tên') : 'Người dùng không tồn tại';
                    });
                } else {
                    row.querySelector('.gift-user-name-cell').textContent = 'N/A';
                }
                row.querySelector('.btn-approve-gift').addEventListener('click', () => openGiftModal(doc.id, gift));
                row.querySelector('.btn-delete-gift').addEventListener('click', () => deleteGiftRequest(doc.id));
            });
        });
    }
    
    // 4. QUẢN LÝ BÀI VIẾT
    function loadPosts() {
        const headers = ['Tiêu đề/Nội dung', 'Tác giả', 'Ngày tạo', 'Lượt thích', 'Hành động'];
        const tbody = createTable(sections.posts, 'Danh sách bài viết', headers, true, 'Thêm bài viết mới');
        document.getElementById('posts-section-add-btn').addEventListener('click', () => openPostModal());

        firestore.collection('posts').orderBy("createdAt", "desc").onSnapshot(snapshot => {
            tbody.innerHTML = '';
            if (snapshot.empty) {
                tbody.innerHTML = `<tr><td colspan="${headers.length}">Chưa có bài viết nào.</td></tr>`;
                return;
            }
            snapshot.forEach(doc => {
                const post = doc.data();
                const postContent = post.content || post.caption || 'N/A';
                const authorName = post.name || post.userName || 'Admin';
                const createdAt = post.createdAt ? post.createdAt.toDate().toLocaleDateString('vi-VN') : 'N/A';
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td title="${postContent}">${postContent.length > 70 ? postContent.substring(0, 70) + '...' : postContent}</td>
                    <td>${authorName}</td>
                    <td>${createdAt}</td>
                    <td>${post.likes || 0}</td>
                    <td>
                        <button class="action-button btn-edit-post" data-key="${doc.id}">Sửa</button>
                        <button class="btn-danger btn-delete-post" data-key="${doc.id}">Xóa</button>
                    </td>
                `;
                tbody.appendChild(row);
                row.querySelector('.btn-edit-post').addEventListener('click', () => openPostModal(doc.id, post));
                row.querySelector('.btn-delete-post').addEventListener('click', () => deletePost(doc.id));
            });
        });
    }

    // 5. QUẢN LÝ TÀI KHOẢN
    function loadUsers() {
        const headers = ['Tên', 'UID', 'Email', 'Điểm', 'Hành động'];
        const tbody = createTable(sections.users, 'Danh sách người dùng', headers);
        firestore.collection('users').onSnapshot(snapshot => {
            tbody.innerHTML = '';
            if (snapshot.empty) {
                tbody.innerHTML = `<tr><td colspan="${headers.length}">Chưa có người dùng nào.</td></tr>`;
                return;
            }
            snapshot.forEach(doc => {
                const user = doc.data();
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${user.name || 'N/A'}</td>
                    <td>${user.uid || doc.id}</td>
                    <td>${user.email || 'N/A'}</td>
                    <td>${user.points || 0}</td>
                    <td><button class="action-button btn-toggle-status" data-key="${doc.id}" data-status="${user.status || 'active'}">${user.status === 'disabled' ? 'Kích hoạt' : 'Vô hiệu hóa'}</button></td>
                `;
                tbody.appendChild(row);
                row.querySelector('.btn-toggle-status').addEventListener('click', e => toggleUserStatus(e.target.dataset.key, e.target.dataset.status));
            });
        });
    }

    // --- CÁC HÀM XỬ LÝ MODAL ---

    // Modal Yêu cầu Thu gom
    const requestModal = document.getElementById('request-modal');
    const requestForm = document.getElementById('request-form');
    function openRequestModal(key, data) {
        requestForm.reset();
        requestForm.querySelector('#request-key').value = key;
        requestForm.querySelector('#request-user-id').value = data.userId || ''; // CẬP NHẬT
        document.getElementById('request-status').value = data.status || data.trangthai || 'pending';
        document.getElementById('request-pincount').value = data.pinCount || '';
        document.getElementById('request-notes').value = data.notes || '';
        requestModal.style.display = 'block';
    }
    requestForm.addEventListener('submit', e => {
        e.preventDefault();
        const key = requestForm.querySelector('#request-key').value;
        const userId = requestForm.querySelector('#request-user-id').value; // CẬP NHẬT
        const requestData = {
            status: document.getElementById('request-status').value,
            pinCount: parseInt(document.getElementById('request-pincount').value, 10) || 0,
            notes: document.getElementById('request-notes').value,
        };
        firestore.collection('requests').doc(key).update(requestData)
            .then(() => {
                // CẬP NHẬT: Gửi thông báo nếu duyệt
                if (requestData.status === 'approved' && userId) {
                    const message = requestData.notes || 'Yêu cầu thu gom pin của bạn đã được duyệt. Chúng tôi sẽ sớm liên hệ với bạn.';
                    sendNotification(userId, 'Yêu cầu thu gom được duyệt', message);
                }
                requestModal.style.display = 'none';
                alert('Cập nhật yêu cầu thành công!');
            }).catch(err => alert("Lỗi khi cập nhật yêu cầu: " + err.message));
    });
    function deleteRequest(key) {
        if (confirm("Bạn có chắc chắn muốn XÓA yêu cầu này không?")) {
            firestore.collection('requests').doc(key).delete().catch(err => alert("Lỗi khi xóa: " + err.message));
        }
    }

    // Modal Địa điểm
    const locationModal = document.getElementById('location-modal');
    const locationForm = document.getElementById('location-form');
    function openLocationModal(key = null, data = {}) {
        locationForm.reset();
        locationForm.querySelector('#location-key').value = key || '';
        document.getElementById('location-modal-title').textContent = key ? 'Chỉnh sửa địa điểm' : 'Thêm địa điểm mới';
        document.getElementById('location-name').value = data.name || '';
        document.getElementById('location-address').value = data.address || '';
        document.getElementById('location-hours').value = data.hours || '';
        document.getElementById('location-phone').value = data.phone || '';
        document.getElementById('location-info').value = data.info || '';
        if (data.coordinates) {
            document.getElementById('location-lat').value = data.coordinates.lat || '';
            document.getElementById('location-lng').value = data.coordinates.lng || '';
        } else {
             document.getElementById('location-lat').value = '';
             document.getElementById('location-lng').value = '';
        }
        locationModal.style.display = 'block';
    }
    locationForm.addEventListener('submit', e => {
        e.preventDefault();
        const key = locationForm.querySelector('#location-key').value;
        const lat = parseFloat(document.getElementById('location-lat').value);
        const lng = parseFloat(document.getElementById('location-lng').value);
        const locationData = {
            name: document.getElementById('location-name').value,
            address: document.getElementById('location-address').value,
            hours: document.getElementById('location-hours').value,
            phone: document.getElementById('location-phone').value,
            info: document.getElementById('location-info').value,
        };
        if (!isNaN(lat) && !isNaN(lng)) {
            locationData.coordinates = { lat: lat, lng: lng };
        }
        const promise = key ? firestore.collection('locations').doc(key).update(locationData) : firestore.collection('locations').add(locationData);
        promise.then(() => {
            locationModal.style.display = 'none';
        }).catch(err => alert("Lỗi khi lưu địa điểm: " + err.message));
    });
    function deleteLocation(key, name) {
        if (confirm(`Bạn có chắc chắn muốn xóa địa điểm "${name}"?`)) {
            firestore.collection('locations').doc(key).delete().catch(err => alert("Lỗi khi xóa: " + err.message));
        }
    }

    // Modal Đổi quà
    const giftModal = document.getElementById('gift-modal');
    const giftForm = document.getElementById('gift-form');
    function openGiftModal(key, data) {
        giftForm.reset();
        giftForm.querySelector('#gift-key').value = key;
        giftForm.querySelector('#gift-user-id').value = data.userId || ''; // CẬP NHẬT
        document.getElementById('gift-reward-name').textContent = data.rewardName || 'Không có';
        document.getElementById('gift-status').value = data.status || 'pending';
        document.getElementById('gift-notes').value = data.notes || '';
        const userNameSpan = document.getElementById('gift-user-name');
        userNameSpan.textContent = 'Đang tải...';
        if (data.userId) {
            firestore.collection('users').doc(data.userId).get().then(userDoc => {
                userNameSpan.textContent = userDoc.exists ? (userDoc.data().name || data.userId) : 'Không tìm thấy';
            });
        }
        giftModal.style.display = 'block';
    }
    giftForm.addEventListener('submit', e => {
        e.preventDefault();
        const key = giftForm.querySelector('#gift-key').value;
        const userId = giftForm.querySelector('#gift-user-id').value; // CẬP NHẬT
        const rewardName = document.getElementById('gift-reward-name').textContent;
        const giftData = { 
            status: document.getElementById('gift-status').value, 
            notes: document.getElementById('gift-notes').value 
        };
        firestore.collection('giftRequests').doc(key).update(giftData)
            .then(() => {
                // CẬP NHẬT: Gửi thông báo nếu duyệt
                if (giftData.status === 'approved' && userId) {
                    const message = giftData.notes || `Yêu cầu đổi quà "${rewardName}" của bạn đã được chấp thuận.`;
                    sendNotification(userId, 'Yêu cầu đổi quà được duyệt', message);
                }
                giftModal.style.display = 'none';
                alert('Xét duyệt thành công!');
            }).catch(err => alert("Lỗi khi xét duyệt: " + err.message));
    });
    function deleteGiftRequest(key) {
        if (confirm("Bạn có chắc chắn muốn XÓA yêu cầu đổi quà này không?")) {
            firestore.collection('giftRequests').doc(key).delete().catch(err => alert("Lỗi khi xóa: " + err.message));
        }
    }

    // Modal Bài viết
    const postModal = document.getElementById('post-modal');
    const postForm = document.getElementById('post-form');
    function openPostModal(key = null, data = {}) {
        postForm.reset();
        postForm.querySelector('#post-key').value = key || '';
        document.getElementById('post-modal-title').textContent = key ? 'Chỉnh sửa bài viết' : 'Thêm bài viết mới';
        document.getElementById('post-caption').value = data.content || data.caption || '';
        postModal.style.display = 'block';
    }
    postForm.addEventListener('submit', e => {
        e.preventDefault();
        const key = postForm.querySelector('#post-key').value;
        const newContent = document.getElementById('post-caption').value;

        if (key) {
            firestore.collection('posts').doc(key).update({ content: newContent })
                .then(() => {
                    postModal.style.display = 'none';
                    alert('Cập nhật bài viết thành công!');
                }).catch(err => alert("Lỗi khi cập nhật bài viết: " + err.message));
        } else {
            firestore.collection('posts').add({
                content: newContent,
                name: 'Admin',
                likes: 0,
                comments: 0,
                createdAt: firebase.firestore.FieldValue.serverTimestamp()
            })
            .then(() => {
                postModal.style.display = 'none';
                alert('Thêm bài viết mới thành công!');
            }).catch(err => alert("Lỗi khi thêm bài viết: " + err.message));
        }
    });
    function deletePost(key) {
        if (confirm("Bạn có chắc chắn muốn XÓA bài viết này không?")) {
            firestore.collection('posts').doc(key).delete().catch(err => alert("Lỗi khi xóa: " + err.message));
        }
    }

    // Xử lý Tài khoản
    function toggleUserStatus(key, currentStatus) {
        const newStatus = currentStatus === 'disabled' ? 'active' : 'disabled';
        const confirmText = newStatus === 'disabled' ? `Bạn có chắc muốn VÔ HIỆU HÓA tài khoản này?` : `Bạn có chắc muốn KÍCH HOẠT lại tài khoản này?`;
        if (confirm(confirmText)) {
            firestore.collection('users').doc(key).update({ status: newStatus }).catch(err => alert("Lỗi cập nhật: " + err.message));
        }
    }
}