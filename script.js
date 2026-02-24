// مصفوفة البيانات (هنا تضع بيانات السكربتات)
const scriptsData = [
    {
        id: 1,
        title: "Blox Fruits Auto-Farm",
        game: "Blox Fruits",
        description: "سكربت تجميع فواكه تلقائي سريع جداً وغير قابل للكشف.",
        code: "loadstring(game:HttpGet('https://raw.githubusercontent.com/Example/Main/Script.lua'))()"
    },
    {
        id: 2,
        title: "Pet Simulator 99 UI",
        game: "Pet Sim 99",
        description: "قائمة غش متكاملة لفتح البيض مجاناً.",
        code: "print('Script Loaded Successfully!')"
    }
];

// وظيفة عرض السكربتات في الصفحة
function displayScripts() {
    const grid = document.getElementById('scriptsGrid');
    grid.innerHTML = ""; // تنظيف الشبكة أولاً

    scriptsData.forEach(script => {
        const card = `
            <div class="script-card bg-[#1e293b] p-6 rounded-2xl border border-gray-800 flex flex-col justify-between">
                <div>
                    <span class="text-xs font-bold text-blue-400 bg-blue-500/10 px-2 py-1 rounded uppercase">${script.game}</span>
                    <h3 class="text-xl font-bold mt-3">${script.title}</h3>
                    <p class="text-gray-400 text-sm mt-2">${script.description}</p>
                </div>
                <button onclick="copyScript('${script.code}')" class="mt-6 w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl transition-all">
                    نسخ السكربت 📋
                </button>
            </div>
        `;
        grid.innerHTML += card;
    });
}

// وظيفة نسخ الكود إلى الحافظة
function copyScript(code) {
    navigator.clipboard.writeText(code);
    alert("تم نسخ الكود بنجاح! يمكنك لصقه الآن في الأداة الخاصة بك.");
}

// تشغيل الوظيفة عند فتح الصفحة
displayScripts();
