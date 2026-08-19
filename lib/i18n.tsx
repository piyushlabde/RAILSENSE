"use client";

import React, { createContext, useContext, useState, useMemo } from "react";

export type Lang = "en" | "ru";

type Dict = typeof en;

const en = {
  nav: {
    pipeline: "Pipeline",
    dashboard: "Live Dashboard",
    stack: "Stack",
    cta: "Open Console",
  },
  hero: {
    eyebrow: "Predictive Maintenance · Industrial IoT",
    title1: "See the failure",
    title2: "before it happens.",
    sub: "RailSense AI streams live telemetry from remote infrastructure, predicts equipment failure ahead of time, and automatically recommends which spare part to dispatch — and from where.",
    cta1: "Open Live Console",
    cta2: "View Architecture",
    stat1: "assets monitored",
    stat2: "avg. warning lead time",
    stat3: "uptime target",
  },
  problem: {
    eyebrow: "The Problem",
    title: "Distance is the failure mode.",
    body: "Rail and industrial assets often sit hours from the nearest depot. By the time a fault is audible or visible, downtime has already started — and the right spare part is rarely on site. Reactive maintenance doesn't scale across a distributed network.",
  },
  pipeline: {
    eyebrow: "Architecture",
    title: "Four stages, one continuous loop.",
    sub: "Every reading moves through the same path — from a physical sensor to a dispatched action.",
    stages: [
      {
        n: "01",
        k: "SENSE",
        t: "Edge telemetry",
        d: "Vibration, temperature and load sensors on-asset stream continuous readings over long-range, low-power links designed for zero-cellular-coverage sites.",
      },
      {
        n: "02",
        k: "STREAM",
        t: "Live ingestion",
        d: "Readings are pushed in real time to a central pipeline, buffered and normalised across every monitored asset on the network.",
      },
      {
        n: "03",
        k: "PREDICT",
        t: "Failure modelling",
        d: "An anomaly-detection model scores each stream against learned failure signatures, producing a risk level and an estimated failure window.",
      },
      {
        n: "04",
        k: "ACT",
        t: "Dispatch logic",
        d: "When risk crosses threshold, the system recommends the specific spare part, the nearest depot holding stock, and the dispatch deadline to avoid unplanned downtime.",
      },
    ],
  },
  dashboard: {
    eyebrow: "Live Console",
    title: "The console, not the pitch.",
    sub: "Synthetic telemetry, running live — the same interface that would sit in front of a maintenance controller.",
    liveFeed: "Live Telemetry",
    assetMap: "Monitored Assets",
    alerts: "Risk Alerts",
    dispatch: "Dispatch Recommendation",
    vibration: "Vibration",
    temperature: "Temperature",
    normal: "Normal",
    warning: "Warning",
    critical: "Critical",
    noAlerts: "No active risk alerts",
    part: "Part",
    depot: "Nearest depot",
    eta: "Dispatch by",
    confidence: "Confidence",
  },
  stack: {
    eyebrow: "Built With",
    title: "The stack under the console.",
  },
  footer: {
    line1: "A predictive-maintenance console for distributed industrial infrastructure.",
    line2: "Built as an independent engineering project.",
  },
};

const ru: Dict = {
  nav: {
    pipeline: "Архитектура",
    dashboard: "Панель управления",
    stack: "Стек",
    cta: "Открыть консоль",
  },
  hero: {
    eyebrow: "Предиктивное обслуживание · Промышленный IoT",
    title1: "Увидеть отказ",
    title2: "до того, как он произойдёт.",
    sub: "RailSense AI получает телеметрию с удалённой инфраструктуры в реальном времени, прогнозирует отказ оборудования заранее и автоматически рекомендует, какую запчасть отправить — и с какого склада.",
    cta1: "Открыть консоль",
    cta2: "Смотреть архитектуру",
    stat1: "объектов под контролем",
    stat2: "среднее время предупреждения",
    stat3: "целевая доступность",
  },
  problem: {
    eyebrow: "Проблема",
    title: "Расстояние — это и есть отказ.",
    body: "Железнодорожные и промышленные объекты часто находятся в часах езды от ближайшего склада. К моменту, когда неисправность становится заметной, простой уже начался — а нужной запчасти на месте, как правило, нет. Реактивное обслуживание не масштабируется на распределённую сеть.",
  },
  pipeline: {
    eyebrow: "Архитектура",
    title: "Четыре этапа, один непрерывный цикл.",
    sub: "Каждое показание проходит один и тот же путь — от физического датчика до отправленного действия.",
    stages: [
      {
        n: "01",
        k: "SENSE",
        t: "Периферийная телеметрия",
        d: "Датчики вибрации, температуры и нагрузки на объекте передают показания по каналам дальнего действия с низким энергопотреблением — для точек без сотовой связи.",
      },
      {
        n: "02",
        k: "STREAM",
        t: "Приём в реальном времени",
        d: "Показания в реальном времени поступают в центральный конвейер, буферизуются и нормализуются по всем объектам сети.",
      },
      {
        n: "03",
        k: "PREDICT",
        t: "Прогнозирование отказов",
        d: "Модель обнаружения аномалий оценивает каждый поток по известным сигнатурам отказов, формируя уровень риска и оценочное окно до отказа.",
      },
      {
        n: "04",
        k: "ACT",
        t: "Логика отправки",
        d: "При превышении порога риска система рекомендует конкретную запчасть, ближайший склад с наличием и крайний срок отправки для предотвращения незапланированного простоя.",
      },
    ],
  },
  dashboard: {
    eyebrow: "Консоль",
    title: "Консоль, а не презентация.",
    sub: "Синтетическая телеметрия в реальном времени — тот же интерфейс, что стоял бы перед диспетчером обслуживания.",
    liveFeed: "Телеметрия",
    assetMap: "Объекты мониторинга",
    alerts: "Оповещения о риске",
    dispatch: "Рекомендация по отправке",
    vibration: "Вибрация",
    temperature: "Температура",
    normal: "Норма",
    warning: "Внимание",
    critical: "Критично",
    noAlerts: "Активных оповещений нет",
    part: "Деталь",
    depot: "Ближайший склад",
    eta: "Отправить до",
    confidence: "Уверенность",
  },
  stack: {
    eyebrow: "Технологии",
    title: "Стек под консолью.",
  },
  footer: {
    line1: "Консоль предиктивного обслуживания для распределённой промышленной инфраструктуры.",
    line2: "Независимый инженерный проект.",
  },
};

const dictionaries: Record<Lang, Dict> = { en, ru };

const I18nContext = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: Dict }>({
  lang: "en",
  setLang: () => {},
  t: en,
});

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const t = useMemo(() => dictionaries[lang], [lang]);
  return <I18nContext.Provider value={{ lang, setLang, t }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}
