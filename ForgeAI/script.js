// متغيرات الاختيارات
let selectedType = "لعبة 3D عالم مفتوح (مثل GTA)";
let selectedLang = "C++ (Unreal Engine 5)";
let selectedAddons = [];
let currentUser = null;

// تفعيل أزرار نوع المشروع
document.querySelectorAll('#projectType .select-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('#projectType .select-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedType = btn.dataset.type;
    });
});

// تفعيل أزرار لغة البرمجة
document.querySelectorAll('#codeLang .select-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('#codeLang .select-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedLang = btn.dataset.lang;
    });
});

// تفعيل الإضافات السريعة
document.querySelectorAll('#quickAddons .tag').forEach(tag => {
    tag.addEventListener('click', () => {
        tag.classList.toggle('active');
        const addon = tag.dataset.addon;
        if (selectedAddons.includes(addon)) {
            selectedAddons = selectedAddons.filter(a => a !== addon);
        } else {
            selectedAddons.push(addon);
        }
    });
});

// نافذة تسجيل الدخول
const authModal = document.getElementById('authModal');
document.getElementById('openAuthBtn').addEventListener('click', () => {
    authModal.classList.remove('hidden');
});
document.getElementById('closeModal').addEventListener('click', () => {
    authModal.classList.add('hidden');
});

function loginWith(platform) {
    currentUser = `مستخدم (${platform})`;
    updateUserUI();
    authModal.classList.add('hidden');
    alert(`تم تسجيل الدخول بنجاح عبر ${platform}!`);
}

function loginWithPhone() {
    const phone = document.getElementById('phoneInput').value.trim();
    if (!phone) {
        alert("الرجاء إدخال رقم الهاتف أولاً.");
        return;
    }
    currentUser = phone;
    updateUserUI();
    authModal.classList.add('hidden');
    alert(`تم التحقق وتسجيل الدخول بالرقم: ${phone}`);
}

function updateUserUI() {
    const status = document.getElementById('userStatus');
    status.textContent = `مرحباً، ${currentUser}`;
    status.classList.remove('hidden');
    document.getElementById('openAuthBtn').textContent = "حسابي";
}

// توليد الكود بالذكاء الاصطناعي (محاكاة ذكية حسب الاختيارات)
document.getElementById('generateBtn').addEventListener('click', () => {
    const prompt = document.getElementById('promptInput').value.trim() || "لعبة عالم مفتوح متكاملة مع نظام حركة وسيارات";
    const codeOutput = document.getElementById('codeOutput');
    const buildStatus = document.getElementById('buildStatus');
    const progressFill = document.getElementById('progressFill');
    const statusText = document.getElementById('statusText');

    buildStatus.classList.remove('hidden');
    progressFill.style.width = "10%";
    statusText.textContent = "جاري تحليل الفكرة وبناء الخريطة 3D...";

    setTimeout(() => {
        progressFill.style.width = "55%";
        statusText.textContent = `جاري كتابة الأكواد بلغة ${selectedLang}...`;
    }, 600);

    setTimeout(() => {
        progressFill.style.width = "100%";
        statusText.textContent = "تم بناء المشروع بنجاح! جاهز للنسخ أو التصدير كملف EXE.";

        const addonsText = selectedAddons.length > 0 ? selectedAddons.join(" | ") : "النظام الأساسي";
        
        let generatedCode = `// ==========================================\n`;
        generatedCode += `// FORGE AI - GENERATED PROJECT SOURCE\n`;
        generatedCode += `// النوع: ${selectedType}\n`;
        generatedCode += `// المحرك/اللغة: ${selectedLang}\n`;
        generatedCode += `// الإضافات المفعلة: ${addonsText}\n`;
        generatedCode += `// الوصف: ${prompt}\n`;
        generatedCode += `// ==========================================\n\n`;

        if (selectedLang.includes("C++")) {
            generatedCode += `#include "CoreMinimal.h"\n#include "GameFramework/Character.h"\n#include "OpenWorldSystem.h"\n\nclass AForgeOpenWorldGame : public AGameModeBase {\npublic:\n    void InitWorld() {\n        LoadMap("3D_OpenWorld_City");\n        EnablePhysicsEngine(true);\n        // تفعيل الإضافات المختارة\n        SetupModules("${addonsText}");\n        SpawnPlayerVehicle("SuperCar_GT", FVector(0, 0, 100));\n    }\n};\n\nint main() {\n    AForgeOpenWorldGame Game;\n    Game.InitWorld();\n    return 0;\n}`;
        } else if (selectedLang.includes("Python")) {
            generatedCode += `import pygame\nfrom panda3d.core import loadPrcFileData\n\n# إعداد محرك اللعبة 3D\nclass ForgeGame3D:\n    def __init__(self):\n        self.title = "${prompt}"\n        self.addons = "${addonsText}"\n        print("Starting 3D Engine...")\n\n    def load_open_world(self):\n        print("Loading 3D City Assets, Vehicles & AI...")\n\nif __name__ == "__main__":\n    game = ForgeGame3D()\n    game.load_open_world()`;
        } else if (selectedLang.includes("HTML")) {
            generatedCode += `<!DOCTYPE html>\n<html>\n<head><title>${prompt}</title></head>\n<body style="background:#000; color:#ff6b00;">\n  <h1>تم بناء الموقع بواسطة FORGE AI</h1>\n  <p>المميزات: ${addonsText}</p>\n</body>\n</html>`;
        } else {
            generatedCode += `using UnityEngine;\n\npublic class ForgeWorldManager : MonoBehaviour {\n    void Start() {\n        Debug.Log("Launching: ${prompt}");\n        // تفعيل: ${addonsText}\n        InitializeOpenWorld();\n    }\n    void InitializeOpenWorld() {\n        // تحميل التضاريس والمركبات ونظام التحكم\n    }\n}`;
        }

        codeOutput.textContent = generatedCode;
    }, 1300);
});

// زر نسخ الكود
document.getElementById('copyCodeBtn').addEventListener('click', () => {
    const code = document.getElementById('codeOutput').textContent;
    navigator.clipboard.writeText(code);
    alert("تم نسخ الكود بنجاح!");
});

// زر تحميل ملف الكود
document.getElementById('downloadCodeBtn').addEventListener('click', () => {
    const code = document.getElementById('codeOutput').textContent;
    const blob = new Blob([code], { type: "text/plain;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "ForgeAI_Project_Source.txt";
    link.click();
});

// زر تصدير ملف EXE (محاكاة حزمة التشغيل)
document.getElementById('downloadExeBtn').addEventListener('click', () => {
    if (!currentUser) {
        alert("يرجى تسجيل الدخول أولاً أو اختيار باقة لتصدير ملفات EXE!");
        authModal.classList.remove('hidden');
        return;
    }
    alert("جاري تجميع حزمة اللعبة وتجهيز ملف ForgeAI_GameBuild_x64.exe للتحميل...");
    const code = document.getElementById('codeOutput').textContent;
    const blob = new Blob([code], { type: "application/octet-stream" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "ForgeAI_GameBuild_x64.exe";
    link.click();
});

// اختيار الباقات
document.querySelectorAll('.select-plan').forEach(btn => {
    btn.addEventListener('click', () => {
        const plan = btn.dataset.plan;
        if (!currentUser) {
            alert(`لقد اخترت: ${plan}. سجل دخولك أولاً لتفعيل الاشتراك.`);
            authModal.classList.remove('hidden');
        } else {
            alert(`تم تفعيل ${plan} لحسابك بنجاح!`);
        }
    });
});