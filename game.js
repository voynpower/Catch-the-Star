// === Catch-the-Star (jon va tezlik bilan) — game.ts ===
// Quyidagi fayl TypeScript sintaksisida yozilgan, brauzerda ishlatish uchun `npx tsc game.ts` bilan game.js ga aylantiring.
// Canvas elementini DOM dan olish — HTML sahifadagi <canvas id="gameCanvas"> elementini topamiz.
var canvas = document.getElementById("gameCanvas"); // HTMLCanvasElement deb type cast qilamiz, chunki getElementById umumiy Element qaytaradi
// Canvas 2D chizish kontekstini olish — shu ctx orqali chizamiz.
var ctx = canvas.getContext("2d"); // `!` bilan TypeScript ga null bo'lmasligini aytamiz (DOM mavjud bo'lsa true)
// O'yinchi (platforma) obyekti — pozitsiya, o'lcham va tezlik
var player = { x: (canvas.width - 50) / 2, y: 550, width: 50, height: 20, speed: 5 };
// x: markazdan boshlaydi, y: pastki qismga yaqin, width/height: o'lcham, speed: keyboard bilan harakat tezligi
// Yulduz (star) obyekti — boshlang'ich holat (tasodifiy x)
var star = { x: Math.random() * (canvas.width - 40) + 20, y: 0, size: 20, speed: 3 };
// x tasodifiy: canvas chegaralari ichida, y: yuqoridan boshlaydi (0), size: radius, speed: pastga tushish tezligi
// O'yin holatini saqlaydigan o'zgaruvchilar:
// Hisob (score) — ushlagan yulduzlar soni yoki ball
var score = 0;
// Jonlar (lives) — yulduzlarni o'tkazib yuborish natijasida kamayadi
var lives = 3;
// O'yin tugadi yoki davom etyaptimi degan bandera
var isGameOver = false;
// Klaviatura tugma holatlarini saqlash uchun obyekt — qaysi tugma bosilgani
var keys = {}; // misol: keys["ArrowLeft"] = true bo'ladi
// Klaviatura bosilganda keys ga true qo'yish — tugma bosilganda chaqiriladi
document.addEventListener("keydown", function (e) { return keys[e.key] = true; }); // har bir keydown voqea uchun keys[obj] = true qilamiz
// Klaviatura qo'yilganda keys dan false o'chirish — tugma ketganda chaqiriladi
document.addEventListener("keyup", function (e) { return keys[e.key] = false; }); // keyup bo'lganda false qilib qo'yamiz
// Matn uchun font va baseline sozlash — skorlari chizilganda yaxshi ko'rinishi uchun
ctx.font = "20px Arial"; // text o'lchami va fonti
ctx.textBaseline = "top"; // text yuqoridan (y) koordinatga nisbatan joylanadi
// Chizish funksiyasi — har frame chaqiriladi va barcha elementlarni chizadi
function draw() {
    // Canvasni tozalash — qora fon bilan to'ldiramiz
    ctx.fillStyle = "black"; // fon rangi qora
    ctx.fillRect(0, 0, canvas.width, canvas.height); // butun canvasni to'ldirish
    // O'yinchi (platformani) chizish — oddiy to'rtburchak
    ctx.fillStyle = "lime"; // platforma rangi yashil (lime)
    ctx.fillRect(player.x, player.y, player.width, player.height); // platformani chizamiz
    // Yulduzni chizish — doira (arc)
    ctx.fillStyle = "yellow"; // yulduz rangi sariq (yellow)
    ctx.beginPath(); // yangi path boshlaymiz
    ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2); // doirani chizamiz: markaz (x,y), radius size
    ctx.fill(); // ichini to'ldiramiz
    // HUD: skor, jon va yulduz tezligini chap yuqori burchakka yozamiz
    ctx.fillStyle = "white"; // matn rangi oq
    ctx.fillText("Score: ".concat(score), 10, 10); // score ni 10,10 koordinatada chizamiz
    ctx.fillText("Lives: ".concat(lives), 10, 35); // lives ni 10,35 da chizamiz
    ctx.fillText("Star speed: ".concat(star.speed.toFixed(1)), 10, 60); // yulduz tezligini 1 decimal bilan ko'rsatamiz
    // Agar o'yin tugagan bo'lsa — katta Game Over matnini o'rtada ko'rsatamiz
    if (isGameOver) {
        ctx.fillStyle = "rgba(0,0,0,0.6)"; // orqa fon uchun yarim shaffof qora
        ctx.fillRect(0, canvas.height / 2 - 60, canvas.width, 120); // o'rtada blok chizamiz
        ctx.fillStyle = "red"; // Game Over qizil rangda
        ctx.font = "48px Arial"; // katta font
        ctx.textAlign = "center"; // markazga hizlash
        ctx.fillText("GAME OVER", canvas.width / 2, canvas.height / 2 - 10); // o'rtada matn
        ctx.font = "20px Arial"; // fontni qaytaramiz kichikroq qilish uchun
        ctx.fillText("Refresh browser to play again", canvas.width / 2, canvas.height / 2 + 30); // qayta o'ynash talabi
        ctx.textAlign = "start"; // textAlign ni default ga qaytarish
    }
}
// 1. Pauza holatini qo'shamiz
var isPaused = false;
// 2. Klaviaturadan 'p' tugmasi bosilganda pauza holatini o'zgartirish
document.addEventListener("keydown", function (e) {
    if (e.key === "p" || e.key === "P") {
        isPaused = !isPaused; // pauza holatini teskari qiladi
    }
    keys[e.key] = true;
});
// Yagona yadro: o'yin logikasi — pozitsiyalarni yangilaydi, kolliziyani tekshiradi va holatni o'zgartiradi
function update() {
    // Agar o'yin tugagan bo'lsa — hech narsa yangilamaymiz (stop)
    if (isGameOver || isPaused)
        return; // isGameOver true bo'lsa update ishlamaydi
    // Player harakatini yangilash — chap/ong tugmalariga qarab x ni o'zgartiramiz
    if ((keys["ArrowLeft"] || keys["a"] || keys["A"]) && player.x > 0)
        player.x -= player.speed;
    // Agar ArrowLeft yoki 'a' bosilsa va ekranning chap chetidan chiqmaydigan bo'lsa — chapga harakat
    if ((keys["ArrowRight"] || keys["d"] || keys["D"]) && player.x + player.width < canvas.width)
        player.x += player.speed;
    // Agar ArrowRight yoki 'd' bosilsa va ekranning o'ng chetidan chiqmaydigan bo'lsa — o'ngga harakat
    // Yulduzni pastga tushirish: y koordinatasiga tezlik qo'shamiz
    star.y += star.speed; // star.speed pixel/ frame bo'yicha pastga harakat tezligini bildiradi
    // Kolliziya tekshiruvi: yulduz o'yinchi bilan tegish shartlarini tekshiramiz
    // Biz oddiy tekshiruv qilamiz: yulduz pastki (y + size) o'yinchi y pozitsiyasidan past bo'lsa va x markazi platformaning ichida bo'lsa
    if (star.y + star.size > player.y && star.x > player.x && star.x < player.x + player.width) {
        // Agar to'qnashuv bo'lsa:
        score++; // skorni 1 ga oshiramiz
        // Yulduz ushlanganida uni yana yuqoridan qayta yaratamiz va uning tezligini biroz oshiramiz — qiyinchilik oshadi
        // Tezlikni asta-sekin oshiramiz va maksimal chegarani qo'yamiz (masalan 12)
        var newSpeed = Math.min(star.speed + 0.25, 12); // har ushlashda 0.25 ga oshadi, maksimal 12
        star = { x: Math.random() * (canvas.width - 40) + 20, y: -20, size: 20, speed: newSpeed };
        // yangi yulduz: tasodifiy x, y biroz yuqoriroq (-20) qilib qo'yamiz, size bir xil, speed esa oshirilgan
        // Qo'shimcha qoidalar: agar kerak bo'lsa har 5 ballga qo'shimcha hayot berish (ixtiyoriy)
        if (score > 0 && score % 25 === 0) { // misol: har 25 ballda 1 jon bonus
            lives++; // hayotni bitta oshiramiz
        }
    }
    // Agar yulduz ekran pastidan chiqib ketsa — uni o'tkazib yuborgan hisoblanadi
    if (star.y - star.size > canvas.height) {
        // Yulduz pastga tushib ketdi — hayotni kamaytiramiz
        lives--; // jonni 1 ga kamaytirish
        // Agar jonlar tugasa — o'yinni tugatamiz
        if (lives <= 0) {
            isGameOver = true; // o'yin tugadi flagini o'rnatamiz
        }
        // Yulduzni qayta boshlash: yangi tasodifiy pozitsiya va tezlikni qayta boshlang'ichga yengil oshirish bilan beramiz
        // Bu yerda biz jon yo'qotganda yulduz tezligini ozgina oshirib qo'yish orqali qiyinchilikni oshirmaymiz,
        // chunki jon yo'qotish — o'yinchi xatosi, shuning uchun yangi yulduzni sekinroq boshlatish ham mumkin.
        star = { x: Math.random() * (canvas.width - 40) + 20, y: -20, size: 20, speed: Math.max(2.5, star.speed - 0.5) };
        // bu yerda speed: oldingi speeddan biroz kamaytiramiz yoki minimal 2.5
    }
    // Ekran chetiga chiqmaslik uchun o'yinchini to'g'rilash
    if (player.x < 0)
        player.x = 0; // chap chetni cheklaymiz
    if (player.x + player.width > canvas.width)
        player.x = canvas.width - player.width; // o'ng chetni cheklaymiz
}
// Asosiy o'yin tsikli — har frame draw va update chaqiradi
function gameLoop() {
    // Avval holatni yangilaymiz
    update(); // logika (harakat, collision, jonlar)
    // Keyin sahnani chizamiz
    draw(); // chizish (canvas)
    // Agar o'yin tugamagan bo'lsa keyingi frame uchun request qilamiz
    if (!isGameOver)
        requestAnimationFrame(gameLoop); // isGameOver bo'lsa tsikl to'xtaydi
}
// O'yinni ishga tushirish — birinchi chaqiriq
gameLoop(); // loop ni boshlaymiz
