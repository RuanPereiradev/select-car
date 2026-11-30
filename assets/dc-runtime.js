/* Minimal standalone runtime for the Select Car pages (exported from the design canvas).
   Renders the page template with Preact: {{ holes }}, <sc-for>, <sc-if>, events, refs and setState. */
(function () {
  var h = preact.h, render = preact.render;
  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  var WHOLE = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/;

  function lookup(path, scope) {
    path = path.trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(path)) return +path;
    var parts = path.split('.'), v, found = false;
    for (var i = scope.length - 1; i >= 0; i--) {
      if (scope[i] && Object.prototype.hasOwnProperty.call(scope[i], parts[0])) { v = scope[i][parts[0]]; found = true; break; }
    }
    if (!found) return undefined;
    for (var k = 1; k < parts.length && v != null; k++) v = v[parts[k]];
    return v;
  }
  function interp(str, scope) {
    var m = str.match(WHOLE);
    if (m) return lookup(m[1], scope);
    return str.replace(HOLE, function (_, p) { var v = lookup(p, scope); return v == null ? '' : String(v); });
  }
  function kids(node, scope) {
    var out = [];
    for (var c = node.firstChild; c; c = c.nextSibling) {
      var r = build(c, scope);
      if (r == null) continue;
      if (Array.isArray(r)) for (var j = 0; j < r.length; j++) out.push(r[j]); else out.push(r);
    }
    return out;
  }
  function build(node, scope) {
    if (node.nodeType === 3) {
      var t = node.nodeValue;
      if (t.indexOf('{{') === -1) return t;
      var v = interp(t, scope);
      return v == null ? '' : (typeof v === 'object' ? '' : String(v));
    }
    if (node.nodeType !== 1) return null;
    var tag = node.localName;
    if (tag === 'sc-for') {
      var list = interp(node.getAttribute('list') || '', scope) || [];
      var as = node.getAttribute('as') || 'item', out = [];
      for (var i = 0; i < list.length; i++) {
        var sc = scope.concat([{}]);
        sc[sc.length - 1][as] = list[i];
        sc[sc.length - 1].$index = i;
        var ks = kids(node, sc);
        for (var j = 0; j < ks.length; j++) out.push(ks[j]);
      }
      return out;
    }
    if (tag === 'sc-if') return interp(node.getAttribute('value') || '', scope) ? kids(node, scope) : null;
    var props = {};
    for (var a = 0; a < node.attributes.length; a++) {
      var at = node.attributes[a], n = at.name;
      if (n.indexOf('hint-') === 0) continue;
      var val = at.value.indexOf('{{') !== -1 ? interp(at.value, scope) : at.value;
      if (n.indexOf('on') === 0 && n.length > 2) {
        n = 'on' + n.slice(2).toLowerCase();
        if (n === 'onchange' && tag === 'input') n = 'oninput';
        if (typeof val !== 'function') continue;
      }
      if (n === 'ref' && typeof val !== 'function') continue;
      props[n] = val;
    }
    return h(tag, props, kids(node, scope));
  }

  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.setState = function (u, cb) {
    var patch = typeof u === 'function' ? u(this.state, this.props) : u;
    this.state = Object.assign({}, this.state, patch);
    schedule();
    if (cb) Promise.resolve().then(cb);
  };
  DCLogic.prototype.forceUpdate = function () { schedule(); };
  window.DCLogic = DCLogic;

  var inst, tplRoot, mountEl, pending = false;
  function draw() {
    pending = false;
    render(h(preact.Fragment, null, kids(tplRoot, [inst.renderVals()])), mountEl);
  }
  function schedule() {
    if (pending || !inst) return;
    pending = true;
    Promise.resolve().then(draw);
  }

  window.DCMount = function (Component, defaults) {
    tplRoot = document.getElementById('dc-template').content;
    mountEl = document.getElementById('dc-root');
    inst = new Component(Object.assign({}, defaults));
    if (!inst.state) inst.state = {};
    draw();
    if (inst.componentDidMount) inst.componentDidMount();
    window.addEventListener('beforeunload', function () { if (inst.componentWillUnmount) inst.componentWillUnmount(); });
  };
})();
