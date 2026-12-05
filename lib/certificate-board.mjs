export const BOARD_WIDTH = 1160;
export const BOARD_HEIGHT = 840;

export const cardLayouts = {
  'aws-cloud': { x: 70, y: 65, width: 228, height: 222, angle: -5 },
  'udacity-programming': { x: 433, y: 55, width: 228, height: 222, angle: 4 },
  'work-recommendation': { x: 850, y: 60, width: 210, height: 270, angle: -4 },
  'eshe-study': { x: 55, y: 330, width: 200, height: 190, angle: 3 },
  'eshe-resources': { x: 335, y: 340, width: 200, height: 190, angle: -5 },
  'eshe-goals': { x: 610, y: 315, width: 200, height: 190, angle: 4 },
  'eshe-safety': { x: 895, y: 385, width: 200, height: 190, angle: -3 },
  'eshe-integrity': { x: 145, y: 590, width: 200, height: 190, angle: -4 },
  'eshe-online': { x: 465, y: 585, width: 210, height: 200, angle: 3 },
  'eshe-course': { x: 785, y: 605, width: 200, height: 190, angle: -4 },
};

// These strings connect documents in the same e-SHE course series.
export const connections = [
  ['eshe-study', 'eshe-resources'], ['eshe-resources', 'eshe-goals'],
  ['eshe-goals', 'eshe-safety'], ['eshe-study', 'eshe-integrity'],
  ['eshe-resources', 'eshe-online'], ['eshe-online', 'eshe-course'],
  ['eshe-goals', 'eshe-course'],
];

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function fitBoard(width, height) {
  const scale = Math.max(0.1, Math.min((width - 32) / BOARD_WIDTH, (height - 32) / BOARD_HEIGHT, 1));
  return { x: (width - BOARD_WIDTH * scale) / 2, y: (height - BOARD_HEIGHT * scale) / 2, scale };
}

export function constrainView(view, width, height) {
  const scale = clamp(view.scale, fitBoard(width, height).scale, 2.2);
  const axis = (offset, viewport, world) => world * scale <= viewport - 32
    ? (viewport - world * scale) / 2
    : clamp(offset, viewport - world * scale - 16, 16);
  return { x: axis(view.x, width, BOARD_WIDTH), y: axis(view.y, height, BOARD_HEIGHT), scale };
}

export function zoomBoard(view, factor, width, height) {
  const scale = clamp(view.scale * factor, fitBoard(width, height).scale, 2.2);
  const ratio = scale / view.scale;
  return constrainView({ x: width / 2 - (width / 2 - view.x) * ratio, y: height / 2 - (height / 2 - view.y) * ratio, scale }, width, height);
}

export function constrainCard(id, x, y) {
  const card = cardLayouts[id];
  // Leave room for the slight paper rotation and the board frame.
  return { x: clamp(x, 40, BOARD_WIDTH - card.width - 40), y: clamp(y, 40, BOARD_HEIGHT - card.height - 40) };
}

export function pinPosition(id, position) {
  const card = cardLayouts[id];
  const radians = card.angle * Math.PI / 180;
  return { x: position.x + card.width / 2 - Math.sin(radians) * 12, y: position.y + Math.cos(radians) * 12 };
}
