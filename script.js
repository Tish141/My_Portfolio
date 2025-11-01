// ===================================
// 1. HIỆU ỨNG GÕ CHỮ (TYPING EFFECT)
// ===================================

const roles = [" student at FPT University in Can Tho", "Coder", "Content Creator", "Freelancer"];
let roleIndex = 0;
let charIndex = 0;
const typingSpeed = 100; // Tốc độ gõ chữ (miliseconds)
const deletingSpeed = 50; // Tốc độ xóa chữ
const delayBetweenRoles = 2000; // Độ trễ giữa các vai trò (2 giây)

const roleTextElement = document.getElementById('role-text');

function type() {
    const currentRole = roles[roleIndex];
    if (charIndex < currentRole.length) {
        roleTextElement.textContent += currentRole.charAt(charIndex);
        charIndex++;
        setTimeout(type, typingSpeed);
    } else {
        // Đã gõ xong, bắt đầu xóa sau 2 giây
        setTimeout(erase, delayBetweenRoles);
    }
}

function erase() {
    const currentRole = roles[roleIndex];
    if (charIndex > 0) {
        roleTextElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, deletingSpeed);
    } else {
        // Đã xóa xong, chuyển sang vai trò tiếp theo
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(type, 500); // Chờ 0.5 giây trước khi gõ vai trò mới
    }
}

// Bắt đầu hiệu ứng khi trang được tải
document.addEventListener('DOMContentLoaded', () => {
    // Chỉ bắt đầu gõ chữ sau khi trang load xong
    setTimeout(type, 1000); 
});

// ===================================
// 2. CHỨC NĂNG NHẠC NỀN
// ===================================

const audio = document.getElementById('background-audio');
const musicToggle = document.getElementById('music-toggle');
const volumeIcon = '<i class="fas fa-volume-up"></i>';
const muteIcon = '<i class="fas fa-volume-mute"></i>';
let isPlaying = false;

// Do hạn chế của trình duyệt, nhạc không thể tự động phát
// Chúng ta sẽ cho nhạc tự phát khi người dùng TƯƠNG TÁC lần đầu (nhấn nút)
musicToggle.addEventListener('click', () => {
    if (isPlaying) {
        audio.pause();
        musicToggle.innerHTML = muteIcon;
        isPlaying = false;
    } else {
        audio.play().catch(error => {
            // Xử lý lỗi nếu không thể phát tự động (ví dụ: cần người dùng tương tác)
            console.error("Lỗi khi phát nhạc: ", error);
            alert("Nhạc nền cần sự cho phép của bạn để bắt đầu phát!");
        });
        musicToggle.innerHTML = volumeIcon;
        isPlaying = true;
    }
});

// Ban đầu hiển thị trạng thái TẮT (Mute)
musicToggle.innerHTML = muteIcon;

// Tùy chọn: Tự động thử phát lần đầu (nếu trình duyệt cho phép)
// audio.play().then(() => {
//     isPlaying = true;
//     musicToggle.innerHTML = volumeIcon;
// }).catch(error => {
//     console.log("Cần người dùng tương tác để phát nhạc.");
//     // Nếu không được, mặc định là mute
//     isPlaying = false;
//     musicToggle.innerHTML = muteIcon;
// });