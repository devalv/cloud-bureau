"use strict";

const jobs = [
  ["phones", "Настройщик хруста огурцов", "Слушает каждый огурец. Фальшивые идут в рассольник."],
  ["night", "Режиссёр кошачьих снов", "Снимает погони. В главной роли всегда один и тот же пакет."],
  ["chef", "Пекарь дырок от бубликов", "Вынимает их из печи ровно за минуту до бубликов."],
  ["detective", "Сыщик вторых носков", "Работает под прикрытием в барабане стиральной машины."],
  ["crown", "Монарх одной лужи", "Каждую весну торжественно расширяет границы."],
  ["beret", "Художник синяков на сливах", "У каждой сливы своя история падения."],
  ["sprout", "Садовник диких мыслей", "Поливает те, что приходят в голову в душе."],
  ["hat", "Дирижёр мурашек", "Следит, чтобы все побежали на самом красивом аккорде."],
  ["cap", "Курьер запаха булочной", "Доставляет за два квартала до самой булочной."],
  ["chef", "Сомелье снежинок", "Различает на языке декабрь, январь и немножко варежки."],
  ["sprout", "Пастух перекати-поля", "Собирает стадо к вечеру. Утром всё сначала."],
  ["night", "Хранитель тёплого места", "Ложится на стул, пока кот отошёл по делам."],
  ["beret", "Гримёр картошки", "Подводит глазки перед съёмками в кулинарной передаче."],
  ["phones", "Дублёр тишины", "Выходит на смену, когда холодильник перестаёт гудеть."],
  ["hat", "Заклинатель простыней", "Одним взглядом заправляет все четыре угла сразу."],
  ["crown", "Посол от дивана", "Ведёт переговоры с пультом о возвращении домой."],
  ["cap", "Водитель пятна от солнца", "Возит его по стене. На поворотах уступает котам."],
  ["detective", "Инспектор параллельных лыж", "Выясняет, где они всё-таки встречаются."],
  ["night", "Будильник для Луны", "Каждый вечер тихонько стучит ложкой по кратеру."],
  ["hat", "Фокусник в сыре", "Влезает в одну дырку, а вылезает уже в другом сорте."],
  ["sprout", "Дрессировщик укропа", "Учит целый пучок притворяться сосновым лесом."],
  ["phones", "Переводчик с чайного", "Умеет отличить «я вскипел» от «смотри, я паровоз»."],
  ["cap", "Парковщик айсбергов", "Оставляет над водой только номерок."],
  ["crown", "Мэр пустой коробки", "Избран единогласно котом, который в ней живёт."],
  ["beret", "Каллиграф на запотевших окнах", "Пишет важные указы. К полудню они теряют силу."],
  ["detective", "Археолог карманов", "По одной крошке восстанавливает облик прошлогодней вафли."],
  ["chef", "Взбиватель морской пены", "По выходным готовит целый океан капучино."]
];

const names = ["Пух", "Бублик", "Капля", "Зефир", "Фыр", "Вата", "Плюш", "Кекс", "Мята", "Туча",
  "Пончик", "Лён", "Пенка", "Ирис", "Бусинка", "Горошек", "Суфле", "Нимб", "Булка", "Укроп"];
const colors = ["#ff7165", "#9d88ff", "#59cfa7", "#6798ff", "#ff96b9", "#ffbc3d"];
const $ = selector => document.querySelector(selector);
const hire = $("#hire");
const panel = $("#panel");
const contents = $("#contents");
const archive = [];
let vacancies = [];

function nextJob() {
  if (!vacancies.length) vacancies = jobs.slice();
  // Avoid repeating a costume across two consecutive hires when possible.
  const different = vacancies.filter(job => job[0] !== archive[0]?.job[0]);
  const pool = different.length ? different : vacancies;
  const job = pool[Math.floor(Math.random() * pool.length)];
  vacancies.splice(vacancies.indexOf(job), 1);
  return job;
}

function employ() {
  const job = nextJob();
  const [outfit, title, duty] = job;
  const name = names[archive.length % names.length];
  const tie = colors[archive.length % colors.length];
  archive.unshift({ job, name, tie });

  $("main").classList.add("working");
  $("h1").textContent = title;
  $("#subtitle").textContent = duty;
  $("#name").textContent = "Это " + name + "!";
  $("#character").style.setProperty("--tie", tie);
  $("#outfit").setAttribute("href", "#" + outfit);
  $("#count").textContent = archive.length;
  $("#hire span").textContent = "Ещё одно облачко";
  const stage = $(".stage");
  stage.classList.remove("hired");
  void stage.offsetWidth;
  stage.classList.add("hired");
}

function paragraph(text) {
  const p = document.createElement("p");
  p.textContent = text;
  contents.append(p);
}

function showPanel(title) {
  $("#panel-title").textContent = title;
  contents.replaceChildren();
  panel.showModal();
  panel.scrollTop = 0;
}

$("#help").onclick = () => {
  showPanel("Как это работает?");
  paragraph("У Пуха уже есть портфель. Осталось найти работу! Нажми «Выдать профессию», и Пух получит случайную должность и рабочую форму.");
  paragraph("Каждое следующее нажатие трудоустроит новое облачко. В бюро " + jobs.length + " вакансий. Когда они закончатся, начнётся новый круг.");
  paragraph("Архив живёт до обновления страницы. Никаких анкет, даже у облаков.");
};

$("#archive").onclick = () => {
  showPanel("Архив бюро");
  if (!archive.length) {
    paragraph("Пока здесь только воздух. Выдай Пуху первую профессию, и здесь появится его личное дело.");
    return;
  }
  for (const { job: [outfit, title, duty], name, tie } of archive) {
    const row = document.createElement("div");
    row.className = "record";
    row.style.setProperty("--tie", tie);
    // All values come from the fixed lists above.
    row.innerHTML = `<svg viewBox="32 0 456 322" fill="none" stroke="#1b2944" stroke-width="5.6"
        stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <use href="#base"/><use href="#${outfit}"/>
      </svg><div><strong>${name} · ${title}</strong><span>${duty}</span></div>`;
    contents.append(row);
  }
};

$("#close").onclick = () => panel.close();
panel.onclick = event => {
  if (event.target !== panel) return;
  const rect = panel.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) panel.close();
};

hire.onclick = employ;
document.addEventListener("keydown", event => {
  if (event.code !== "Space" || panel.open || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.target !== document.body && event.target !== hire) return;
  event.preventDefault();
  if (event.repeat) return;
  hire.classList.add("pressed");
  hire.click();
});
document.addEventListener("keyup", () => hire.classList.remove("pressed"));
window.addEventListener("blur", () => hire.classList.remove("pressed"));
