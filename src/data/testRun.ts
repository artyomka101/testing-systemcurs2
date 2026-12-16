import { tests } from "./tests";
import type { Question, TestRun } from "../types/testRun";

const questionsByTest: Record<number, Question[]> = {
  "1": [
    {
      id: "q1",
      type: "single",
      points: 2,
      correctAnswers: ["1"],
      title: "Как объявить переменную, значение которой можно переназначать?",
      options: [
        {
          id: "1",
          text: "let",
        },
        {
          id: "2",
          text: "const",
        },
        {
          id: "3",
          text: "import",
        },
      ],
    },
    {
      id: "q2",
      type: "multiple",
      points: 3,
      correctAnswers: ["1", "3"],
      title: "Какие значения имеют тип boolean?",
      options: [
        {
          id: "1",
          text: "true",
        },
        {
          id: "2",
          text: '"false"',
        },
        {
          id: "3",
          text: "false",
        },
        {
          id: "4",
          text: "0",
        },
      ],
    },
    {
      id: "q3",
      type: "text",
      points: 2,
      correctAnswers: ["map"],
      title:
        "Какой метод массива создаёт новый массив, преобразуя каждый элемент?",
      description: "Введите название метода без точки и скобок.",
    },
    {
      id: "q4",
      type: "multiple",
      points: 3,
      correctAnswers: ["1", "3"],
      title: "Какие методы изменяют исходный массив?",
      options: [
        {
          id: "1",
          text: "push",
        },
        {
          id: "2",
          text: "map",
        },
        {
          id: "3",
          text: "pop",
        },
        {
          id: "4",
          text: "filter",
        },
      ],
    },
  ],
  "2": [
    {
      id: "q1",
      type: "single",
      points: 2,
      correctAnswers: ["1"],
      title: "Что такое компонент React?",
      options: [
        {
          id: "1",
          text: "Функция, которая описывает часть пользовательского интерфейса",
        },
        {
          id: "2",
          text: "Любой файл с расширением .css",
        },
        {
          id: "3",
          text: "Сервер для хранения данных",
        },
      ],
    },
    {
      id: "q2",
      type: "multiple",
      points: 3,
      correctAnswers: ["1", "3"],
      title: "Какие утверждения о props верны?",
      options: [
        {
          id: "1",
          text: "Props передаются от родительского компонента к дочернему",
        },
        {
          id: "2",
          text: "Дочерний компонент должен изменять props напрямую",
        },
        {
          id: "3",
          text: "Через props можно передавать функции",
        },
        {
          id: "4",
          text: "В props можно передавать только строки",
        },
      ],
    },
    {
      id: "q3",
      type: "text",
      points: 2,
      correctAnswers: ["useState"],
      title: "Как называется хук для хранения состояния в React?",
      description: "Введите название хука без скобок.",
    },
    {
      id: "q4",
      type: "multiple",
      points: 3,
      correctAnswers: ["1", "4"],
      title: "Какие значения подходят для key в изменяемом списке?",
      options: [
        {
          id: "1",
          text: "Стабильный уникальный ID элемента из данных",
        },
        {
          id: "2",
          text: "Новое случайное число при каждом рендере",
        },
        {
          id: "3",
          text: "Индекс массива, даже если элементы меняются местами",
        },
        {
          id: "4",
          text: "Уникальный ID, созданный один раз при добавлении элемента",
        },
      ],
    },
  ],
  "3": [
    {
      id: "q1",
      type: "single",
      points: 2,
      correctAnswers: ["1"],
      title: "Какой компонент отображает дочерний маршрут?",
      options: [
        {
          id: "1",
          text: "Outlet",
        },
        {
          id: "2",
          text: "Link",
        },
        {
          id: "3",
          text: "Navigate",
        },
      ],
    },
    {
      id: "q2",
      type: "multiple",
      points: 3,
      correctAnswers: ["1", "3"],
      title: "Какие утверждения о Link верны?",
      options: [
        {
          id: "1",
          text: "Путь задаётся через prop to",
        },
        {
          id: "2",
          text: "Для каждого перехода обязательно перезагружает документ",
        },
        {
          id: "3",
          text: "Используется для внутренних переходов",
        },
        {
          id: "4",
          text: "Описывает массив маршрутов",
        },
      ],
    },
    {
      id: "q3",
      type: "text",
      points: 2,
      correctAnswers: ["useParams"],
      title: "Какой хук возвращает параметры динамического маршрута?",
      description: "Введите название хука без скобок.",
    },
    {
      id: "q4",
      type: "multiple",
      points: 3,
      correctAnswers: ["1", "3"],
      title: "Какие пути содержат динамический параметр?",
      options: [
        {
          id: "1",
          text: "/tests/:testId",
        },
        {
          id: "2",
          text: "/tests",
        },
        {
          id: "3",
          text: "/users/:userId",
        },
        {
          id: "4",
          text: "/profile",
        },
      ],
    },
  ],
  "4": [
    {
      id: "q1",
      type: "single",
      points: 2,
      correctAnswers: ["1"],
      title: "Какой тип описывает логическое значение в TypeScript?",
      options: [
        {
          id: "1",
          text: "boolean",
        },
        {
          id: "2",
          text: "string",
        },
        {
          id: "3",
          text: "number",
        },
      ],
    },
    {
      id: "q2",
      type: "multiple",
      points: 3,
      correctAnswers: ["1", "3"],
      title: "Какие объявления описывают массив строк?",
      options: [
        {
          id: "1",
          text: "string[]",
        },
        {
          id: "2",
          text: "number[]",
        },
        {
          id: "3",
          text: "Array<string>",
        },
        {
          id: "4",
          text: "boolean",
        },
      ],
    },
    {
      id: "q3",
      type: "text",
      points: 2,
      correctAnswers: ["type"],
      title:
        "Какое ключевое слово используется для объявления псевдонима типа?",
      description: "Введите одно ключевое слово.",
    },
    {
      id: "q4",
      type: "multiple",
      points: 3,
      correctAnswers: ["1", "2", "4"],
      title: "Что можно описать с помощью type?",
      options: [
        {
          id: "1",
          text: "Структуру объекта",
        },
        {
          id: "2",
          text: "Объединение нескольких типов",
        },
        {
          id: "3",
          text: "Фактическую загрузку данных с сервера",
        },
        {
          id: "4",
          text: "Псевдоним примитивного типа",
        },
      ],
    },
  ],
  "5": [
    {
      id: "q1",
      type: "single",
      points: 2,
      correctAnswers: ["1"],
      title: "Какой элемент обозначает основное содержимое страницы?",
      options: [
        {
          id: "1",
          text: "main",
        },
        {
          id: "2",
          text: "aside",
        },
        {
          id: "3",
          text: "footer",
        },
      ],
    },
    {
      id: "q2",
      type: "multiple",
      points: 3,
      correctAnswers: ["1", "3"],
      title: "Какие элементы имеют семантическое значение?",
      options: [
        {
          id: "1",
          text: "article",
        },
        {
          id: "2",
          text: "div",
        },
        {
          id: "3",
          text: "nav",
        },
        {
          id: "4",
          text: "span",
        },
      ],
    },
    {
      id: "q3",
      type: "text",
      points: 2,
      correctAnswers: ["for"],
      title: "Какой атрибут связывает label с полем по его id в обычном HTML?",
      description: "Введите имя атрибута HTML, не JSX.",
    },
    {
      id: "q4",
      type: "multiple",
      points: 3,
      correctAnswers: ["1", "3"],
      title: "Какие утверждения о заголовках верны?",
      options: [
        {
          id: "1",
          text: "h1–h6 обозначают уровни заголовков",
        },
        {
          id: "2",
          text: "Уровень выбирают только по нужному размеру шрифта",
        },
        {
          id: "3",
          text: "Заголовки отражают структуру содержимого",
        },
        {
          id: "4",
          text: "h2 всегда должен быть визуально меньше любого h3",
        },
      ],
    },
  ],
  "6": [
    {
      id: "q1",
      type: "single",
      points: 2,
      correctAnswers: ["1"],
      title: "Как включить Flexbox для контейнера?",
      options: [
        {
          id: "1",
          text: "display: flex",
        },
        {
          id: "2",
          text: "position: flex",
        },
        {
          id: "3",
          text: "flex: block",
        },
      ],
    },
    {
      id: "q2",
      type: "multiple",
      points: 3,
      correctAnswers: ["1", "2", "4"],
      title: "Какие свойства применяются к flex-контейнеру?",
      options: [
        {
          id: "1",
          text: "justify-content",
        },
        {
          id: "2",
          text: "align-items",
        },
        {
          id: "3",
          text: "flex-grow",
        },
        {
          id: "4",
          text: "flex-wrap",
        },
      ],
    },
    {
      id: "q3",
      type: "text",
      points: 2,
      correctAnswers: ["gap"],
      title: "Какое свойство задаёт расстояние между flex-элементами?",
      description: "Введите имя CSS-свойства.",
    },
    {
      id: "q4",
      type: "multiple",
      points: 3,
      correctAnswers: ["1", "2", "4"],
      title: "Какие утверждения о Flexbox верны?",
      options: [
        {
          id: "1",
          text: "flex-direction задаёт направление главной оси",
        },
        {
          id: "2",
          text: "justify-content выравнивает по главной оси",
        },
        {
          id: "3",
          text: "align-items всегда выравнивает по горизонтали",
        },
        {
          id: "4",
          text: "flex-wrap разрешает перенос элементов",
        },
      ],
    },
  ],
};
export const testRuns: TestRun[] = tests.map((test) => ({
  id: test.id,
  title: test.title,
  description: test.description,
  questions: questionsByTest[test.id],
}));