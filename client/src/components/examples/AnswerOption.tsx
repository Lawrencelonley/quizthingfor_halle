import AnswerOption from '../AnswerOption';
import { useState } from 'react';

export default function AnswerOptionExample() {
  const [selected, setSelected] = useState('');

  return (
    <div>
      <AnswerOption
        id="q1"
        value="option1"
        label="Chicken, BBQ sauce, onions, cilantro"
        selected={selected === 'option1'}
        onSelect={setSelected}
      />
      <AnswerOption
        id="q1"
        value="option2"
        label="Pepperoni, mushrooms, cheese blend"
        selected={selected === 'option2'}
        onSelect={setSelected}
      />
    </div>
  );
}
