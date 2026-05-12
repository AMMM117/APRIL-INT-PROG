import componentsImg from './assets/components.png';
import jsxImg from './assets/jsx-ui.png';
import propsImg from './assets/config.png';
import stateImg from './assets/state-mgmt.png';

const CORE_CONCEPTS = [
  {
    title: 'Components',
    description: 'Reusable pieces of a React app.',
    image: componentsImg,
  },
  {
    title: 'JSX',
    description: 'Lets you write HTML inside JavaScript.',
    image: jsxImg,
  },
  {
    title: 'Props',
    description: 'Used to pass data between components.',
    image: propsImg,
  },
  {
    title: 'State',
    description: 'Lets components store changing data.',
    image: stateImg,
  },
];
function CoreConcept({ image, title, description }) {
  return (
    <li>
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <p>{description}</p>
    </li>);
}
export default function CoreConcepts() {
  return (
    <section id="core-concepts">
      <h2>Core Concepts</h2>
      <ul>
        {CORE_CONCEPTS.map((conceptItem) => (
          <CoreConcept key={conceptItem.title} {...conceptItem} />
        ))}
      </ul>
    </section>);
}
