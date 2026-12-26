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

export const undoMove: Code = {
  caption: 'C#, from IUndoAble.cs and AnonymizedPlayerController.State.cs',
  source: `public interface IUndoAble
{
    void Undo();
}

private void UndoMovement()
{
    if (_savedStates.Count <= 1)
    {
        return;
    }

    int lastIndex = _savedStates.Count - 1;
    PlayerState currentState = _savedStates[lastIndex];
    _savedStates.RemoveAt(lastIndex);
    // ...
    PlayerState previousState = _savedStates.LastOrDefault();
    // ...
    UndoStateObjects(currentState);

    RestorePlayerState(previousState);
    // ...
    if (currentState.LastInput == InputSequenceEnum.Mix)
    {
        UndoMovement();
    }
    // ...
}

private void UndoStateObjects(PlayerState currentState)
{
    foreach (var undoAble in currentState.UndoAbleObjects)
    {
        undoAble.Undo();
    }
}`,
};

export const layerPreview: Code = {
  caption: 'C#, from MultiLayerLevelManager.cs',
  source: `private void SetPreviewLayer(GameColorEnum color, bool isPreview)
{
    LevelLayerTilemap target = GetLevelLayerTilemap(color);
    if (target)
    {
        target.gameObject.SetActive(isPreview);
        int _GameplayLayerMaskIndex = AnonymizedTransformHelper.GameplayLayerMaskIndex;
        int _GameplayOverlayLayerMaskIndex = AnonymizedTransformHelper.GameplayOverlayLayerMaskIndex;

        int maskTarget = isPreview ? _GameplayOverlayLayerMaskIndex : _GameplayLayerMaskIndex;
        int maskCurrent = !isPreview ? _GameplayOverlayLayerMaskIndex : _GameplayLayerMaskIndex;

        target.transform.ChangeLayersRecursivelyVerify(maskCurrent, maskTarget);
    }
}

private void SetCurrentLayerToPreview(bool isPreview)
{
    var current = GetLevelLayerTilemap(_currentLayerColor);
    if (current == null) return;
    current.transform.localPosition = isPreview ? new Vector3(0, 0, 8) : new Vector3(0, 0, 0);
}`,
};

export const moveResult: Code = {
  caption: 'C#, from AnonymizedPlayerController.Movement.cs',
  source: `private MovementResultEnum GetMovementResultEnum(GameColorEnum targetColor, bool bCanMove, bool hitFirewall,
    bool validColorSequence)
{
    if (bCanMove)
    {
        if (hitFirewall)
        {
            return validColorSequence
                ? MovementResultEnum.ValidFireWallMorphMove
                : MovementResultEnum.ValidFireWallMove;
        }

        return validColorSequence
            ? MovementResultEnum.ValidMorphMove
            : MovementResultEnum.ValidMove;
    }

    if (hitFirewall)
    {
        return validColorSequence && targetColor == _playerData.playerColor
            ? MovementResultEnum.HitFireWallShock
            : MovementResultEnum.HitFireWall;
    }

    return MovementResultEnum.InvalidMove;
}`,
};
