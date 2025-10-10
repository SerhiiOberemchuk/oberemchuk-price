import { $, component$, useSignal } from "@builder.io/qwik";
import { type DocumentHead } from "@builder.io/qwik-city";
// import { transporter } from "~/lib/utils/nodemailer";
import { addons, plans } from "~/price.data";

// const sendemail = server$(async function (
//   name: string,
//   email: string,
//   text: string
// ) {
//   try {
//     const respon = transporter.sendMail({
//       from: '"Maddison Foo Koch" <maddison53@ethereal.email>',
//       to: email,
//       subject: `Hello ✔ ${name}`,
//       text, // plain‑text body
//       // html: "<b>Hello world?</b>", // HTML body
//     });
//     return (await respon).response;
//   } catch (error) {
//     return JSON.stringify(error);
//   }
// });

export default component$(() => {
  const name = useSignal<string | undefined>(undefined);
  const email = useSignal<string | undefined>(undefined);
  const text = useSignal<string | undefined>(undefined);
  return (
    <main>
      <header class="container hero">
        <div class="badge"> · Web Development</div>
        <h1>
          Розробка сайтів на NextJS, SvelteKit, Qwik, React: Landing, Corporate,
          E-commerce
        </h1>
        <p class="subtitle">
          Працюю як full-stack розробник. Індивідуальний дизайн або робота за
          вашим макетом. Швидкість, SEO та інтеграції під бізнес-цілі.
        </p>
        <div class="hero-actions">
          <a class="btn primary" href="#pricing">
            Перейти до прайсу
          </a>
          <a class="btn ghost" href="#contact">
            Отримати консультацію
          </a>
        </div>
      </header>

      {/* <section class="container toggle">
        <span class={yearly.value ? "muted" : ""}>Разово</span>
        <button
          type="button"
          aria-label="Перемкнути режим ціноутворення"
          class={"switch" + (yearly.value ? " on" : "")}
          onClick$={() => (yearly.value = !yearly.value)}
        >
          <span class="knob" />
        </button>
        <span class={!yearly.value ? "muted" : ""}>Пакет (зі знижкою)</span>
      </section> */}

      <section id="pricing" class="container grid">
        {plans.map((p) => (
          <article
            key={p.id}
            class={"card" + (p.highlight ? " highlight" : "")}
          >
            {p.highlight && <div class="flag">Найпопулярніший</div>}
            <h3>{p.title}</h3>
            <p class="tagline">{p.tagline}</p>
            <div class="price">
              <span class="amount">€{p.price}</span>
            </div>
            <ul class="features">
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <a class="btn primary stretch" href="#contact">
              {p.cta}
            </a>
          </article>
        ))}
      </section>

      <section class="container addons">
        <h2>Додаткові послуги</h2>
        <ul class="addon-list">
          {addons.map((a) => (
            <li class="addon" key={a.name}>
              <span>{a.name}</span>
              <strong>{a.price}</strong>
            </li>
          ))}
        </ul>
        <p class="hint">
          Можу виконати по вашому макету (Figma) або створити індивідуальний
          дизайн. Працюю прозоро: чіткі етапи, дедлайни, звітність.
        </p>
      </section>

      <section class="container process">
        <h2>Як працюю</h2>
        <ol class="steps">
          <li>
            <strong>Бриф</strong> — цілі, референси, контент.
          </li>
          <li>
            <strong>Дизайн</strong> — індивідуальний або по вашому макету.
          </li>
          <li>
            <strong>Розробка</strong> — Qwik, NextJS, React, Svelte висока
            швидкість, чистий код.
          </li>
          <li>
            <strong>Інтеграції</strong> — оплати, CRM, аналітика.
          </li>
          <li>
            <strong>Запуск</strong> — деплой, SEO-базис, супровід.
          </li>
        </ol>
      </section>

      <section class="container tech">
        <h2>Технології</h2>
        <ul class="chips">
          <li>NextJS</li>
          <li>React</li>
          <li>SvelteKit</li>
          <li>Qwik</li>
          <li>TypeScript</li>
          <li>Node.js</li>
          <li>NestJs</li>
          <li>CMS / Headless</li>
          <li>GA4, Meta Pixel</li>
          <li>Schema.org</li>
        </ul>
      </section>

      <section class="container faq">
        <h2>FAQ</h2>
        <details>
          <summary>Чи можна зробити сайт за моїм дизайном?</summary>
          <p>Так, реалізую чітко за вашим макетом або створю індивідуальний.</p>
        </details>
        <details>
          <summary>Скільки часу займає розробка?</summary>
          <p>
            Landing: 5–10 робочих днів, Corporate: 10–15, E-commerce: 25+
            залежно від обсягу.
          </p>
        </details>
        <details>
          <summary>Що входить у базове SEO?</summary>
          <p>Title/meta, OG, чиста семантика, мапа сайту, базова Schema.</p>
        </details>
      </section>

      <section id="contact" class="container contact">
        <h2>Готові розпочати?</h2>
        <p>Опишіть коротко задачу — відповім з пропозицією та термінами.</p>

        <form
          class="form"
          // method="post" action="api/send-email"
        >
          <div class="fields">
            <input
              name="name"
              type="text"
              defaultValue={undefined}
              bind:value={name}
              placeholder="Ваше ім’я"
              required
            />
            <input
              name="email"
              type="email"
              bind:value={email}
              placeholder="Email"
              required
            />
          </div>
          <textarea
            bind:value={text}
            name="message"
            placeholder="Опишіть проєкт…"
            rows={5}
            required
          />
          <button
            class="btn primary"
            type="button"
            onClick$={$(async () => {
              // if (!name.value && !email.value && !text.value) return;
              // const response = await sendemail(
              //   name.value as string,
              //   email.value as string,
              //   text.value as string
              // );
              // alert(response);
            })}
          >
            Надіслати запит
          </button>
        </form>
        <p class="micro">
          Або напишіть напряму:{" "}
          <a href="mailto:serhiioberemchuk@gmail.com">
            serhiioberemchuk@gmail.com
          </a>
        </p>
      </section>

      <footer class="container footer">
        <p>© {new Date().getFullYear()} · Сергій Оберемчук</p>
      </footer>
    </main>
  );
});

export const head: DocumentHead = {
  title: "Прайс — Розробка сайтів на Qwik | OBRIYM",
  meta: [
    {
      name: "description",
      content:
        "Landing, Corporate, E-commerce на Qwik: швидкість, SEO, індивідуальний дизайн або робота за вашим макетом. Інтеграції оплат, CRM, аналітика.",
    },
    { property: "og:title", content: "Прайс · Розробка сайтів на Qwik" },
    {
      property: "og:description",
      content: "Швидкі сайти з SEO та інтеграціями.",
    },
    { property: "og:type", content: "website" },
  ],
  // links: [
  //   { rel: "stylesheet", href: "/global.css" }, // один CSS-файл з публічної папки
  // ],
};
