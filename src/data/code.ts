import type { Code } from './projects';

/** Excerpts from Da's own code, shortened. "// ..." marks what was cut. */

export const comboMatch: Code = {
  caption: 'C#, from ColorRecognizer.cs',
  source: `public bool GetColors(List<MovementEnum> input, out List<GameColorEnum> colors)
{
    bool isMatch = false;
    colors = new List<GameColorEnum>();
    foreach (var combo in Combos)
    {
        if (combo == null || combo.Value.Inputs == null)
            continue;

        // Get last n input equal to length of combo inputs
        int comboLength = combo.Value.Inputs.Count;

        if (input.Count < combo.Value.Inputs.Count)
            continue;

        recentInput = input.GetRange(input.Count - comboLength, comboLength);

        bool isSequenceMatch = true;

        for (int i = 0; i < comboLength; i++)
        {
            if (combo.Value.Inputs[i] != recentInput[i])
            {
                isSequenceMatch = false;
                break;
            }
        }

        if (isSequenceMatch)
        {
            isMatch = true;
            colors.Add(combo.Value.Color);
        }
    }

    return isMatch;
}`,
};

export const spellQueue: Code = {
  caption: 'C++, from BaseSpellObject and FireSpellObjects',
  url: 'https://github.com/Arcant-Spell-Producktion/Project-Pentagram/tree/develop/Project-Pentagram/Game/BattleScene/GameObject/SpellObject',
  source: `void BaseSpellObject::Next()
{
    m_TotalTime = 0.0f;
    if (m_SpellUpdateQueue.size() == 0) { m_SpellState = SpellObjectState::Done; return; }
    m_CurrentUpdateFunc = m_SpellUpdateQueue.front();
    m_SpellUpdateQueue.pop();
}

void QueueMoveEvent(glm::vec3 startPos, glm::vec3 endPos, float travelTime)
{
    glm::vec3 direction = endPos - startPos;

    QueueUpdateFunction(
        [this, startPos, direction, travelTime](float dt)
        {
            if (m_TotalTime >= travelTime)
            {
                Next();
                return;
            }
            float progress = m_TotalTime / travelTime;

            this->position.x = startPos.x + direction.x * progress;
            this->position.y = startPos.y + direction.y * progress;
        }
    );
}

void FireSpell1::Initialize()
{
    // ...
    QueueMoveEvent(startPos, endPos, travelTime);

    QueueHitEvent();
    QueueDoneEvent();
}`,
};
