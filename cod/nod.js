/* ==========================================================================
   🚀 كود المنصة الموحد والمدمج - البشمهندس إبراهيم 2026
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    // 1️⃣ جلب عناصر شريط التنقل السفلي (Bottom Nav)
    const nav = document.querySelector('.bottom-nav');
    const indicator = document.querySelector('.nav-indicator');
    const navLinks = document.querySelectorAll(".nav-link");
    
    // جلب اسم الملف المفتوح حالياً بالمتصفح تلقائياً (مثل: room.html أو index.html)
    const currentFile = window.location.pathname.split("/").pop().toLowerCase();
    let hasActive = false;

    /* ----------------------------------------------------------------------
       🎯 أولاً: فحص الروابط وتحديد وتنشيط الزر الحالي تلقائياً عند فتح الصفحة
       ---------------------------------------------------------------------- */
    navLinks.forEach(link => {
        // إزالة أي كلاس active قديم لتجنب التكرار
        link.classList.remove("active");
        
        const linkHref = link.getAttribute("href");
        if (linkHref && linkHref !== "#") {
            // جلب اسم الملف فقط من الـ href المكتوب في الـ HTML
            const linkFile = linkHref.split("/").pop().toLowerCase();

            // إذا تطابق اسم الملف المفتوح مع الـ href، يتم تنشيط الزر فوراً
            if (currentFile === linkFile && linkFile !== "") {
                link.classList.add("active");
                setTimeout(() => updateIndicator(link), 50); // تأخير بسيط لضمان دقة الأبعاد
                hasActive = true;
            }
        }
    });

    // إذا لم يجد تطابق (مثلاً الصفحة الرئيسية فتحت كـ / بدون اسم ملف)، ينور أول زر كافتراضي
    if (!hasActive && navLinks[0]) {
        navLinks[0].classList.add("active");
        setTimeout(() => updateIndicator(navLinks[0]), 50);
    }

    /* ----------------------------------------------------------------------
       🎯 ثانياً: إدارة أحداث الضغط (Click) والانتقال بسلاسة
       ---------------------------------------------------------------------- */
    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            const href = link.getAttribute("href");
            
            // 🛑 لو اللينك مجرد علامة # (أكواد أو حسابي) حرك الأنميشن فقط واقفل الانتقال
            if (href === "#" || href === "") {
                e.preventDefault();
                navLinks.forEach(l => l.classList.remove("active"));
                link.classList.add("active");
                updateIndicator(link);
            }
            // 🟢 لو لينك حقيقي لصفحة ثانية (مثل: cod/ROOM.html)، المتصفح هينتقل تلقائياً وبسلاسة تامة دون تعطيل
        });
    });

    /* ----------------------------------------------------------------------
       🎯 ثالثاً: دالة تحريك المؤشر الخلفي الذهبي بدقة فائقة متوافقة مع الـ RTL
       ---------------------------------------------------------------------- */
    function updateIndicator(activeLink) {
        if (!indicator || !nav) return;
        
        const navRect = nav.getBoundingClientRect();
        const linkRect = activeLink.getBoundingClientRect();

        // حساب المسافة بدقة متناهية متوافقة مع اتجاه الشاشات العربي والإنجليزي
        const leftPosition = linkRect.left - navRect.left;

        // تطبيق الأبعاد والموقع الجديد على الفاصل الذهبي
        indicator.style.width = `${linkRect.width}px`;
        indicator.style.left = `${leftPosition}px`;
    }

    /* ----------------------------------------------------------------------
       🎯 رابعاً: ضمان بقاء المؤشر بمكانه عند تدوير الموبايل أو تغيير حجم الشاشة
       ---------------------------------------------------------------------- */
    window.addEventListener("resize", () => {
        const active = document.querySelector(".nav-link.active");
        if (active) updateIndicator(active);
    });
});

/* ==========================================================================
   📱 خامساً: دالة تجميع البيانات وفتح محادثة الواتساب تلقائياً (خارج الـ DOM)
   ========================================================================== */
function sendToWhatsApp(event) {
    event.preventDefault(); // منع إعادة تحميل الصفحة الافتراضي

    // جلب القيم التي كتبها الطالب من النموذج
    const name = document.getElementById('studentName').value.trim();
    const phone = document.getElementById('studentPhone').value.trim();
    const msg = document.getElementById('studentMsg').value.trim();

    // تجهيز نص الرسالة الاحترافي المرتب
    const baseText = `السلام عليكم يا بشمهندس إبراهيم، أنا الطالب: ${name}%0A` +
                     `رقم هاتف التواصل: ${phone}%0A` +
                     `لدي استفسار بخصوص المنصة:%0A"${msg}"`;

    // رقم هاتف البشمهندس بصيغة النداء الدولي لمصر بدون أصفار
    const whatsappNumber = "201068061560";

    // دمج الرابط بالرسالة المجهزة
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${baseText}`;

    // فتح الرابط في تبويب جديد وإرسال البيانات فوراً
    window.open(whatsappUrl, '_blank');
}

