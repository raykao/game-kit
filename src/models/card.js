// Card model and factory
export const CardType = {
  OFFENSIVE: 'offensive',
  DEFENSIVE: 'defensive',
  BUFF: 'buff',
  DEBUFF: 'debuff'
};

export const TargetType = {
  SELF: 'self',
  OPPONENT: 'opponent',
  ANY: 'any'
};

export function createCard({ id, name, description, type, effect }) {
  const normalizedEffect = {
    stat: effect.stat,
    magnitude: effect.magnitude,
    duration: effect.duration ?? Infinity,
    targetType: effect.targetType ?? TargetType.ANY
  };

  return {
    id,
    name,
    description,
    type,
    effect: normalizedEffect
  };
}
