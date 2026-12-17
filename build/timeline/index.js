/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ 862
() {


;// external ["wp","blocks"]
const external_wp_blocks_namespaceObject = window["wp"]["blocks"];
;// external "React"
const external_React_namespaceObject = window["React"];
;// external ["wp","i18n"]
const external_wp_i18n_namespaceObject = window["wp"]["i18n"];
;// external ["wp","blockEditor"]
const external_wp_blockEditor_namespaceObject = window["wp"]["blockEditor"];
;// external ["wp","components"]
const external_wp_components_namespaceObject = window["wp"]["components"];
;// ./src/settings.js
/**
 * Global defaults from Settings → Milepost Timeline, printed by PHP as window.milepostSettings.
 * Blocks that leave a setting empty use these in the editor preview; on the
 * frontend PHP applies the same defaults.
 */

const SETTINGS = {
  orientation: 'vertical',
  hoverEffect: 'lift',
  settingsUrl: '',
  ...(typeof window !== 'undefined' ? window.milepostSettings : {})
};
const ORIENTATIONS = {
  vertical: (0,external_wp_i18n_namespaceObject.__)('Vertical', 'milepost-timeline'),
  horizontal: (0,external_wp_i18n_namespaceObject.__)('Horizontal', 'milepost-timeline')
};
const HOVER_EFFECTS = {
  none: (0,external_wp_i18n_namespaceObject.__)('None', 'milepost-timeline'),
  lift: (0,external_wp_i18n_namespaceObject.__)('Lift', 'milepost-timeline'),
  shadow: (0,external_wp_i18n_namespaceObject.__)('Shadow', 'milepost-timeline'),
  grow: (0,external_wp_i18n_namespaceObject.__)('Grow', 'milepost-timeline'),
  outline: (0,external_wp_i18n_namespaceObject.__)('Outline', 'milepost-timeline')
};
;// ./src/lanes/graph.mjs
/**
 * Milepost lanes: the graph.
 *
 * Pure function, no WordPress imports. includes/lanes.php has a line-by-line
 * PHP port; tests/lanes-fixtures.json is run against both, so keep them in step.
 *
 * Model: every item is a row, in editor order. Lane i is drawn in column i.
 * A lane's line runs from its first marker to its last one. A lane that
 * "branches from" P starts with a curve out of P; a lane that "merges into" T
 * carries on to T's next item, or to a later T item that lists the lane in its
 * mergeIn, and ends with a curve into it. Curves are drawn
 * in the row before the fork or merge, from that row's marker height to the
 * next row's marker.
 *
 * @param {Array<{id: string, from?: string, into?: string}>} lanes
 * @param {Array<string|{lane?: string, mergeIn?: string[]}>} items Each item's
 *   lane id (or an object with its lane and the lanes that merge in at it), in order.
 * @return {{rows: Array, warnings: Array}}
 *   rows[r] = {
 *     lane:     column of the item,
 *     segments: [[lane, from, to]], from 'top'|'marker', to 'marker'|'bottom',
 *     curves:   [[fromLane, toLane, colorLane]], from this row's marker height to the next row's marker,
 *     forkFrom: lane this item's lane branches from here, or null,
 *     mergesIn: lanes that merge into this item,
 *   }
 *   warnings = [['fork'|'merge', lane, otherLane]] for links that can't be drawn.
 */
function computeGraph(lanes, items) {
  const index = {};
  lanes.forEach((lane, i) => {
    index[lane.id] = i;
  });
  const norm = items.map(item => item && typeof item === 'object' ? item : {
    lane: item
  });
  const laneOf = norm.map(({
    lane: id
  }) => id && index[id] !== undefined ? index[id] : 0);
  const mergeIn = norm.map(({
    mergeIn: ids
  }) => Array.isArray(ids) ? ids : []);
  const link = (id, self) => id && index[id] !== undefined && index[id] !== self ? index[id] : null;
  const first = lanes.map(() => -1);
  const last = lanes.map(() => -1);
  laneOf.forEach((l, r) => {
    if (first[l] === -1) {
      first[l] = r;
    }
    last[l] = r;
  });
  const rows = laneOf.map(l => ({
    lane: l,
    segments: [],
    curves: [],
    forkFrom: null,
    mergesIn: []
  }));
  const warnings = [];

  // Ends first: forks need to know how far the parent lane reaches.
  const end = lanes.map((lane, l) => last[l]);
  const mergeTo = lanes.map(() => null);
  lanes.forEach((lane, l) => {
    const t = link(lane.into, l);
    if (first[l] === -1 || t === null) {
      return;
    }
    // The first later item of T that asks for this lane, else T's next item.
    let row = -1;
    let next = -1;
    for (let r = last[l] + 1; r < laneOf.length; r++) {
      if (laneOf[r] !== t) {
        continue;
      }
      if (next === -1) {
        next = r;
      }
      if (mergeIn[r].includes(lane.id)) {
        row = r;
        break;
      }
    }
    if (row === -1) {
      row = next;
    }
    if (row === -1) {
      warnings.push(['merge', l, t]);
      return;
    }
    end[l] = row;
    mergeTo[l] = t;
  });
  lanes.forEach((lane, l) => {
    if (first[l] === -1) {
      return;
    }
    const s = first[l];
    const p = link(lane.from, l);
    if (p !== null) {
      if (first[p] !== -1 && first[p] < s && end[p] >= s) {
        rows[s - 1].curves.push([p, l, l]);
        rows[s].forkFrom = p;
      } else {
        warnings.push(['fork', l, p]);
      }
    }

    // The line runs between these two markers.
    const lineEnd = mergeTo[l] === null ? end[l] : end[l] - 1;
    for (let r = s; r <= lineEnd; r++) {
      const from = r === s ? 'marker' : 'top';
      const to = r === lineEnd ? 'marker' : 'bottom';
      if (!(from === 'marker' && to === 'marker')) {
        rows[r].segments.push([l, from, to]);
      }
    }
    if (mergeTo[l] !== null) {
      rows[end[l] - 1].curves.push([l, mergeTo[l], l]);
      rows[end[l]].mergesIn.push(l);
    }
  });
  return {
    rows,
    warnings
  };
}

/** Colours for lanes without their own, after the first lane (which uses the line colour). */
const LANE_PALETTE = ['#38a169', '#ed8936', '#805ad5'];
const MAX_LANES = 4;

/**
 * CSS colour of lane i.
 *
 * @param {Array<{color?: string}>} lanes
 * @param {number} i
 * @return {string}
 */
function laneColor(lanes, i) {
  const color = lanes[i] && lanes[i].color;
  if (color && /^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(color)) {
    return color;
  }
  return i === 0 ? 'var(--milepost-line-color, var(--milepost-default-line-color, #3858e9))' : LANE_PALETTE[(i - 1) % LANE_PALETTE.length];
}

/** True when a timeline uses the branching layout. */
function hasLanes(lanes) {
  return Array.isArray(lanes) && lanes.length >= 2;
}
;// ./src/timeline/save.js




/**
 * Classes for the settings a timeline sets itself. Settings left empty get
 * no class here: PHP adds the global default when the block renders.
 */
function timelineClasses({
  orientation,
  hoverEffect,
  lanes
}) {
  const branching = hasLanes(lanes);
  return [branching && 'milepost-has-lanes', !branching && orientation && `milepost-orientation-${orientation}`, hoverEffect && `milepost-hover-${hoverEffect}`].filter(Boolean).join(' ');
}
function save({
  attributes
}) {
  const {
    lineColor,
    backgroundColor,
    itemSpacing,
    lanes
  } = attributes;
  const blockProps = external_wp_blockEditor_namespaceObject.useBlockProps.save({
    className: timelineClasses(attributes) || undefined,
    style: {
      '--milepost-line-color': lineColor,
      '--milepost-background-color': backgroundColor,
      '--milepost-item-spacing': `${itemSpacing}px`,
      '--milepost-lane-count': hasLanes(lanes) ? lanes.length : undefined
    }
  });
  return (0,external_React_namespaceObject.createElement)("div", {
    ...blockProps
  }, (0,external_React_namespaceObject.createElement)(external_wp_blockEditor_namespaceObject.InnerBlocks.Content, null));
}
;// external ["wp","element"]
const external_wp_element_namespaceObject = window["wp"]["element"];
;// external ["wp","data"]
const external_wp_data_namespaceObject = window["wp"]["data"];
;// ./src/lanes/Rail.js
/* unused harmony import specifier */ var createElement;
/* unused harmony import specifier */ var sprintf;
/* unused harmony import specifier */ var __;
/* unused harmony import specifier */ var Rail_laneColor;

/**
 * Editor preview of a lane row: the rail and the lane label.
 * Mirrors milepost_lanes_rail_html() and milepost_lanes_label_html() in includes/lanes.php.
 */



/** Display name of lane i. */
function laneLabel(lanes, i) {
  const lane = lanes[i];
  if (lane && lane.label && lane.label.trim()) {
    return lane.label;
  }
  /* translators: %d: lane number */
  return (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('Lane %d', 'milepost-timeline'), i + 1);
}
function Rail({
  row,
  lanes
}) {
  return createElement("div", {
    className: "milepost-rail",
    "aria-hidden": "true"
  }, row.segments.map(([lane, from, to]) => createElement("span", {
    key: `l${lane}`,
    className: `milepost-rail__line is-from-${from} is-to-${to}`,
    style: {
      '--milepost-lane': lane,
      '--milepost-lane-color': Rail_laneColor(lanes, lane)
    }
  })), row.curves.map(([from, to, color]) => createElement("svg", {
    key: `c${from}-${to}`,
    className: "milepost-rail__curve",
    style: {
      '--milepost-curve-start': Math.min(from, to),
      '--milepost-curve-span': Math.abs(to - from),
      '--milepost-lane-color': Rail_laneColor(lanes, color)
    },
    viewBox: "0 0 100 100",
    preserveAspectRatio: "none",
    focusable: "false"
  }, createElement("path", {
    d: to > from ? 'M0 0C0 50 100 50 100 100' : 'M100 0C100 50 0 50 0 100'
  }))));
}
function LaneLabel({
  row,
  lanes,
  show
}) {
  const name = laneLabel(lanes, row.lane);
  const notes = [];
  if (row.forkFrom !== null) {
    /* translators: 1: lane name, 2: the lane it branches from */
    notes.push(sprintf(__('%1$s branches from %2$s here.', 'milepost-timeline'), name, laneLabel(lanes, row.forkFrom)));
  }
  row.mergesIn.forEach(merging => {
    /* translators: 1: lane name, 2: the lane it merges into */
    notes.push(sprintf(__('%1$s merges into %2$s here.', 'milepost-timeline'), laneLabel(lanes, merging), name));
  });
  return createElement("span", {
    className: `milepost-item-lane${show ? '' : ' milepost-sr-only'}`,
    style: {
      '--milepost-lane-color': Rail_laneColor(lanes, row.lane)
    }
  }, name, notes.length > 0 && createElement("span", {
    className: "milepost-sr-only"
  }, " ", notes.join(' ')));
}
;// ./src/lanes/LanesPanel.js

/**
 * Timeline sidebar: the Lanes panel.
 */







function newId(lanes) {
  let id;
  do {
    id = Math.random().toString(36).slice(2, 7);
  } while (lanes.some(lane => lane.id === id));
  return id;
}
function LanesPanel({
  clientId,
  lanes,
  showLaneLabels,
  setAttributes
}) {
  const list = Array.isArray(lanes) ? lanes : [];
  const branching = hasLanes(list);
  const blocks = (0,external_wp_data_namespaceObject.useSelect)(select => select(external_wp_blockEditor_namespaceObject.store).getBlocks(clientId), [clientId]);
  const {
    updateBlockAttributes
  } = (0,external_wp_data_namespaceObject.useDispatch)(external_wp_blockEditor_namespaceObject.store);
  const items = (0,external_wp_element_namespaceObject.useMemo)(() => blocks.map(b => ({
    lane: b.attributes.lane || '',
    mergeIn: b.attributes.mergeIn || []
  })), [blocks]);
  const warnings = (0,external_wp_element_namespaceObject.useMemo)(() => branching ? computeGraph(list, items).warnings : [], [branching, list, items]);
  const setLanes = next => setAttributes({
    lanes: next
  });
  const update = (i, changes) => setLanes(list.map((lane, j) => j === i ? {
    ...lane,
    ...changes
  } : lane));
  const move = (i, by) => {
    const next = [...list];
    [next[i], next[i + by]] = [next[i + by], next[i]];
    setLanes(next);
  };
  const addLanes = () => {
    const main = {
      id: newId(list),
      label: (0,external_wp_i18n_namespaceObject.__)('Main', 'milepost-timeline')
    };
    const branch = {
      id: newId([main]),
      label: (0,external_wp_i18n_namespaceObject.__)('Branch', 'milepost-timeline'),
      from: main.id,
      into: main.id
    };
    setLanes([main, branch]);
  };
  const addLane = () => {
    /* translators: %d: lane number */
    setLanes([...list, {
      id: newId(list),
      label: (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('Lane %d', 'milepost-timeline'), list.length + 1)
    }]);
  };
  const removeAll = () => {
    // eslint-disable-next-line no-alert
    if (!window.confirm((0,external_wp_i18n_namespaceObject.__)('Remove all lanes? The timeline goes back to a single line. Your items are kept.', 'milepost-timeline'))) {
      return;
    }
    updateBlockAttributes(blocks.map(b => b.clientId), {
      lane: undefined,
      mergeIn: undefined
    });
    setAttributes({
      lanes: undefined
    });
  };
  const removeLane = i => {
    if (list.length <= 2) {
      removeAll();
      return;
    }
    const gone = list[i];
    const rest = list.filter((_, j) => j !== i);
    const used = blocks.filter(b => (b.attributes.lane || list[0].id) === gone.id);
    if (used.length) {
      const message = (0,external_wp_i18n_namespaceObject.sprintf)(/* translators: 1: lane being removed, 2: lane its items move to */
      (0,external_wp_i18n_namespaceObject.__)('Remove “%1$s”? Its items move to “%2$s”.', 'milepost-timeline'), laneLabel(list, i), laneLabel(rest, 0));
      // eslint-disable-next-line no-alert
      if (!window.confirm(message)) {
        return;
      }
      updateBlockAttributes(used.map(b => b.clientId), {
        lane: undefined
      });
    }
    blocks.filter(b => (b.attributes.mergeIn || []).includes(gone.id)).forEach(b => updateBlockAttributes(b.clientId, {
      mergeIn: b.attributes.mergeIn.filter(id => id !== gone.id)
    }));
    setLanes(rest.map(lane => ({
      ...lane,
      from: lane.from === gone.id ? undefined : lane.from,
      into: lane.into === gone.id ? undefined : lane.into
    })));
  };
  const linkOptions = i => [{
    label: (0,external_wp_i18n_namespaceObject.__)('None', 'milepost-timeline'),
    value: ''
  }, ...list.filter((_, j) => j !== i).map(lane => ({
    label: laneLabel(list, list.indexOf(lane)),
    value: lane.id
  }))];
  const warningText = ([type, lane, other]) => type === 'fork' ? (0,external_wp_i18n_namespaceObject.sprintf)(/* translators: 1: lane name, 2: the lane it should branch from */
  (0,external_wp_i18n_namespaceObject.__)('%1$s branches from %2$s, but %2$s’s line isn’t running at %1$s’s first item. %1$s starts on its own.', 'milepost-timeline'), laneLabel(list, lane), laneLabel(list, other)) : (0,external_wp_i18n_namespaceObject.sprintf)(/* translators: 1: lane name, 2: the lane it should merge into */
  (0,external_wp_i18n_namespaceObject.__)('%1$s merges into %2$s, but %2$s has no items after %1$s’s last item. %1$s ends on its own.', 'milepost-timeline'), laneLabel(list, lane), laneLabel(list, other));
  return (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.PanelBody, {
    title: (0,external_wp_i18n_namespaceObject.__)('Lanes', 'milepost-timeline'),
    initialOpen: branching
  }, !branching && (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("p", null, (0,external_wp_i18n_namespaceObject.__)('Split the line into lanes that branch off and merge back: a company and its offices, two people’s stories, parallel workstreams.', 'milepost-timeline')), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.Button, {
    variant: "secondary",
    onClick: addLanes
  }, (0,external_wp_i18n_namespaceObject.__)('Add lanes', 'milepost-timeline'))), branching && (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("p", {
    className: "milepost-lanes-note"
  }, (0,external_wp_i18n_namespaceObject.__)('Timelines with lanes use the vertical branching layout.', 'milepost-timeline')), list.map((lane, i) => (0,external_React_namespaceObject.createElement)("div", {
    className: "milepost-lane-settings",
    key: lane.id
  }, (0,external_React_namespaceObject.createElement)("div", {
    className: "milepost-lane-settings__head"
  }, (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.Dropdown, {
    popoverProps: {
      placement: 'left-start'
    },
    renderToggle: ({
      isOpen,
      onToggle
    }) => (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.Button, {
      className: "milepost-lane-swatch",
      style: {
        background: laneColor(list, i)
      },
      onClick: onToggle,
      "aria-expanded": isOpen,
      label: (0,external_wp_i18n_namespaceObject.sprintf)(/* translators: %s: lane name */
      (0,external_wp_i18n_namespaceObject.__)('Color of %s', 'milepost-timeline'), laneLabel(list, i))
    }),
    renderContent: () => (0,external_React_namespaceObject.createElement)("div", {
      className: "milepost-lane-color-popover"
    }, (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.ColorPalette, {
      value: lane.color,
      onChange: color => update(i, {
        color: color || undefined
      })
    }))
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.TextControl, {
    className: "milepost-lane-settings__name",
    label: (0,external_wp_i18n_namespaceObject.__)('Lane name', 'milepost-timeline'),
    hideLabelFromVision: true,
    value: lane.label || '',
    onChange: label => update(i, {
      label
    }),
    __nextHasNoMarginBottom: true
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.Button, {
    size: "small",
    icon: "arrow-up-alt2",
    label: (0,external_wp_i18n_namespaceObject.__)('Move up', 'milepost-timeline'),
    disabled: i === 0,
    onClick: () => move(i, -1)
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.Button, {
    size: "small",
    icon: "arrow-down-alt2",
    label: (0,external_wp_i18n_namespaceObject.__)('Move down', 'milepost-timeline'),
    disabled: i === list.length - 1,
    onClick: () => move(i, 1)
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.Button, {
    size: "small",
    icon: "no-alt",
    label: (0,external_wp_i18n_namespaceObject.__)('Remove lane', 'milepost-timeline'),
    onClick: () => removeLane(i)
  })), (0,external_React_namespaceObject.createElement)("div", {
    className: "milepost-lane-settings__links"
  }, (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.SelectControl, {
    label: (0,external_wp_i18n_namespaceObject.__)('Branches from', 'milepost-timeline'),
    value: lane.from || '',
    options: linkOptions(i),
    onChange: from => update(i, {
      from: from || undefined
    }),
    __nextHasNoMarginBottom: true
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.SelectControl, {
    label: (0,external_wp_i18n_namespaceObject.__)('Merges into', 'milepost-timeline'),
    value: lane.into || '',
    options: linkOptions(i),
    onChange: into => update(i, {
      into: into || undefined
    }),
    __nextHasNoMarginBottom: true
  })))), (0,external_React_namespaceObject.createElement)("div", {
    className: "milepost-lanes-actions"
  }, (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.Button, {
    variant: "secondary",
    onClick: addLane,
    disabled: list.length >= (/* inlined export .MAX_LANES */4)
  }, (0,external_wp_i18n_namespaceObject.__)('Add lane', 'milepost-timeline')), (0,external_React_namespaceObject.createElement)("span", {
    className: "milepost-lanes-count"
  }, (0,external_wp_i18n_namespaceObject.sprintf)(/* translators: 1: number of lanes, 2: maximum */
  (0,external_wp_i18n_namespaceObject.__)('%1$d of %2$d', 'milepost-timeline'), list.length, (/* inlined export .MAX_LANES */4)))), warnings.map(w => (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.Notice, {
    key: w.join('-'),
    status: "warning",
    isDismissible: false,
    className: "milepost-lanes-warning"
  }, warningText(w))), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.ToggleControl, {
    label: (0,external_wp_i18n_namespaceObject.__)('Show lane names on cards', 'milepost-timeline'),
    help: (0,external_wp_i18n_namespaceObject.__)('Hidden names are still read out by screen readers.', 'milepost-timeline'),
    checked: showLaneLabels !== false,
    onChange: value => setAttributes({
      showLaneLabels: value
    }),
    __nextHasNoMarginBottom: true
  }), (0,external_React_namespaceObject.createElement)("p", {
    className: "milepost-lanes-help"
  }, (0,external_wp_i18n_namespaceObject.__)('Pick each item’s lane in its own settings. Items are rows in time order. A lane merges at the next item of the lane it merges into, unless a later item says “merges in here”.', 'milepost-timeline')), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.Button, {
    variant: "link",
    isDestructive: true,
    onClick: removeAll
  }, (0,external_wp_i18n_namespaceObject.__)('Remove lanes', 'milepost-timeline'))));
}
;// ./src/timeline/edit.js










const ALLOWED_BLOCKS = ['milepost/timeline-item'];
const TEMPLATE = [['milepost/timeline-item', {}], ['milepost/timeline-item', {}]];

/* translators: %s: the default value from Settings → Milepost Timeline, e.g. "Vertical" */
const defaultLabel = label => (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('Default (%s)', 'milepost-timeline'), label);
const toOptions = (choices, defaultValue) => [{
  label: defaultLabel(choices[defaultValue] || defaultValue),
  value: ''
}, ...Object.entries(choices).map(([value, label]) => ({
  label,
  value
}))];
function Edit({
  attributes,
  setAttributes,
  clientId
}) {
  const {
    orientation,
    hoverEffect,
    lineColor,
    backgroundColor,
    itemSpacing,
    lanes,
    showLaneLabels
  } = attributes;
  const branching = hasLanes(lanes);

  // Preview un-set settings with the global defaults, as PHP does on the frontend.
  const blockProps = (0,external_wp_blockEditor_namespaceObject.useBlockProps)({
    className: timelineClasses({
      orientation: orientation || SETTINGS.orientation,
      hoverEffect: hoverEffect || SETTINGS.hoverEffect,
      lanes
    }),
    style: {
      '--milepost-line-color': lineColor,
      '--milepost-background-color': backgroundColor,
      '--milepost-item-spacing': `${itemSpacing}px`,
      '--milepost-lane-count': branching ? lanes.length : undefined
    }
  });
  return (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)(external_wp_blockEditor_namespaceObject.InspectorControls, null, (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.PanelBody, {
    title: (0,external_wp_i18n_namespaceObject.__)('Timeline Settings', 'milepost-timeline'),
    initialOpen: true
  }, branching ? (0,external_React_namespaceObject.createElement)("p", {
    className: "milepost-lanes-note"
  }, (0,external_wp_i18n_namespaceObject.__)('Orientation: timelines with lanes use the vertical branching layout.', 'milepost-timeline')) : (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.SelectControl, {
    label: (0,external_wp_i18n_namespaceObject.__)('Orientation', 'milepost-timeline'),
    value: orientation || '',
    options: toOptions(ORIENTATIONS, SETTINGS.orientation),
    onChange: value => setAttributes({
      orientation: value || undefined
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.SelectControl, {
    label: (0,external_wp_i18n_namespaceObject.__)('Card Hover Effect', 'milepost-timeline'),
    value: hoverEffect || '',
    options: toOptions(HOVER_EFFECTS, SETTINGS.hoverEffect),
    onChange: value => setAttributes({
      hoverEffect: value || undefined
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.RangeControl, {
    label: (0,external_wp_i18n_namespaceObject.__)('Item Spacing (px)', 'milepost-timeline'),
    value: itemSpacing,
    onChange: value => setAttributes({
      itemSpacing: value
    }),
    min: 10,
    max: 100,
    step: 5
  })), (0,external_React_namespaceObject.createElement)(LanesPanel, {
    clientId: clientId,
    lanes: lanes,
    showLaneLabels: showLaneLabels,
    setAttributes: setAttributes
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.PanelBody, {
    title: (0,external_wp_i18n_namespaceObject.__)('Colors', 'milepost-timeline'),
    initialOpen: false
  }, (0,external_React_namespaceObject.createElement)("p", null, (0,external_React_namespaceObject.createElement)("strong", null, (0,external_wp_i18n_namespaceObject.__)('Line Color', 'milepost-timeline'))), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.ColorPalette, {
    value: lineColor,
    onChange: value => setAttributes({
      lineColor: value || undefined
    })
  }), (0,external_React_namespaceObject.createElement)("p", {
    style: {
      marginTop: '20px'
    }
  }, (0,external_React_namespaceObject.createElement)("strong", null, (0,external_wp_i18n_namespaceObject.__)('Background Color', 'milepost-timeline'))), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.ColorPalette, {
    value: backgroundColor,
    onChange: value => setAttributes({
      backgroundColor: value
    })
  }), (0,external_React_namespaceObject.createElement)("p", {
    className: "milepost-defaults-hint"
  }, (0,external_wp_i18n_namespaceObject.__)('Clear a color to use the site-wide default.', 'milepost-timeline'), ' ', SETTINGS.settingsUrl && (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.ExternalLink, {
    href: SETTINGS.settingsUrl
  }, (0,external_wp_i18n_namespaceObject.__)('Settings → Milepost Timeline', 'milepost-timeline'))))), (0,external_React_namespaceObject.createElement)("div", {
    ...blockProps
  }, (0,external_React_namespaceObject.createElement)(external_wp_blockEditor_namespaceObject.InnerBlocks, {
    allowedBlocks: ALLOWED_BLOCKS,
    template: TEMPLATE,
    renderAppender: external_wp_blockEditor_namespaceObject.InnerBlocks.ButtonBlockAppender
  })));
}
;// ./src/timeline/deprecated.js



/**
 * v1 (before global settings): orientation and line colour always saved,
 * with defaults of "vertical" and #3858e9.
 *
 * Migration keeps the orientation as saved, so no existing timeline changes
 * layout, but drops the default line colour so it follows Settings → Milepost Timeline.
 */
const v1 = {
  attributes: {
    orientation: {
      type: 'string',
      default: 'vertical'
    },
    lineColor: {
      type: 'string',
      default: '#3858e9'
    },
    backgroundColor: {
      type: 'string'
    },
    itemSpacing: {
      type: 'number',
      default: 40
    }
  },
  supports: {
    align: ['wide', 'full'],
    html: false,
    spacing: {
      margin: true,
      padding: true
    }
  },
  migrate(attributes) {
    const {
      lineColor,
      ...rest
    } = attributes;
    return lineColor && lineColor.toLowerCase() !== '#3858e9' ? {
      ...rest,
      lineColor
    } : rest;
  },
  save({
    attributes
  }) {
    const {
      orientation,
      lineColor,
      backgroundColor,
      itemSpacing
    } = attributes;
    const blockProps = external_wp_blockEditor_namespaceObject.useBlockProps.save({
      className: `milepost-orientation-${orientation}`,
      style: {
        '--milepost-line-color': lineColor,
        '--milepost-background-color': backgroundColor,
        '--milepost-item-spacing': `${itemSpacing}px`
      }
    });
    return (0,external_React_namespaceObject.createElement)("div", {
      ...blockProps
    }, (0,external_React_namespaceObject.createElement)(external_wp_blockEditor_namespaceObject.InnerBlocks.Content, null));
  }
};
/* harmony default export */ const deprecated = ([v1]);
;// ./src/timeline/block.json
const block_namespaceObject = /*#__PURE__*/JSON.parse('{"$schema":"https://schemas.wp.org/trunk/block.json","apiVersion":3,"name":"milepost/timeline","version":"1.0.0","title":"Milepost Timeline","category":"design","icon":"clock","description":"Create a beautiful vertical or horizontal timeline. By CodeThem.com.","keywords":["timeline","milestone","history","roadmap"],"textdomain":"milepost-timeline","attributes":{"orientation":{"type":"string","enum":["vertical","horizontal"]},"hoverEffect":{"type":"string","enum":["none","lift","shadow","grow","outline"]},"lineColor":{"type":"string"},"backgroundColor":{"type":"string"},"itemSpacing":{"type":"number","default":40},"lanes":{"type":"array","items":{"type":"object"}},"showLaneLabels":{"type":"boolean","default":true}},"providesContext":{"milepost/lanes":"lanes","milepost/showLaneLabels":"showLaneLabels"},"supports":{"align":["wide","full"],"html":false,"spacing":{"margin":true,"padding":true}},"editorScript":"file:./index.js","editorStyle":"file:./index.css","style":"file:./style-index.css"}');
;// ./src/timeline/index.js







(0,external_wp_blocks_namespaceObject.registerBlockType)(block_namespaceObject, {
  edit: Edit,
  save: save,
  deprecated: deprecated
});

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/chunk loaded */
/******/ 	(() => {
/******/ 		const deferred = [];
/******/ 		__webpack_require__.O = (result, chunkIds, fn) => {
/******/ 			if(chunkIds) {
/******/ 				deferred.push([chunkIds, fn]);
/******/ 				return;
/******/ 			}
/******/ 			for (var i = 0; i < deferred.length; i++) {
/******/ 				let [chunkIds, fn] = deferred[i];
/******/ 				let fulfilled = true;
/******/ 				for (var j = 0; j < chunkIds.length; j++) {
/******/ 					if (__webpack_require__.O.j(chunkIds[j])) {
/******/ 						chunkIds.splice(j--, 1);
/******/ 					} else {
/******/ 						fulfilled = false;
/******/ 					}
/******/ 				}
/******/ 				if(fulfilled) {
/******/ 					deferred.splice(i--, 1)
/******/ 					const r = fn();
/******/ 					if (r !== undefined) result = r;
/******/ 				}
/******/ 			}
/******/ 			return result;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.hasOwn(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		// no baseURI
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		const installedChunks = {
/******/ 			643: 0,
/******/ 			627: 0
/******/ 		};
/******/ 		
/******/ 		// no chunk on demand loading
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		__webpack_require__.O.j = (chunkId) => (installedChunks[chunkId] === 0);
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		const webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
/******/ 			let [chunkIds, moreModules, runtime] = data;
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId, i = 0;
/******/ 			if(chunkIds.some((id) => (installedChunks[id] !== 0))) {
/******/ 				for(moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 					}
/******/ 				}
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(;i < chunkIds.length; i++) {
/******/ 				chunkId = chunkIds[i];
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 			return __webpack_require__.O(result);
/******/ 		}
/******/ 		
/******/ 		const chunkLoadingGlobal = Array.isArray(globalThis["webpackChunkmilepost_timeline"]) ? globalThis["webpackChunkmilepost_timeline"] : (globalThis["webpackChunkmilepost_timeline"] = []);
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module depends on other loaded chunks and execution need to be delayed
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, [627], () => (__webpack_require__(862)))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;