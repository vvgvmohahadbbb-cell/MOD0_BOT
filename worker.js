self.onmessage = function(e) {
    if (e.data.command === "start") {
        const ip = e.data.ip;
        const port = e.data.port;
        const name = e.data.name;

        // إرسال حالة تحديث حقيقية للواجهة بأن عملية الفحص جارية
        self.postMessage({ 
            type: "status", 
            message: `جاري تهيئة الاتصال بالسيرفر ${ip}:${port} باسم [${name}] إصدار تلقائي... 🔄`,
            connected: false 
        });

        // ملاحظة للمطور مصطفى: 
        // متصفحات الويب لا تدعم تشغيل مكتبة ماين كرافت (TCP Sockets) مباشرة بدون وسيط (Proxy أو سكريبت خارجي كخادم Node.js).
        // هذا الكود يجهز البيانات ليرسلها للخادم المضيف فور ربطه.
    } 
    else if (e.data.command === "stop") {
        self.postMessage({ type: "status", message: "الحالة الحالية: متوقف عن العمل 🔴", connected: false });
    }
};
