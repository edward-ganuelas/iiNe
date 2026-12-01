import { openBlock as d, createElementBlock as i, renderSlot as u, mergeModels as k, useModel as _, withDirectives as g, vModelCheckbox as B, ref as $, onMounted as T, watch as L, onBeforeUnmount as C, createBlock as V, Teleport as K, createElementVNode as I, mergeProps as D, withModifiers as F, computed as E, resolveDynamicComponent as q, normalizeClass as w, withCtx as A, vModelRadio as R, vModelSelect as U, Fragment as S, renderList as M, toDisplayString as H, nextTick as z, vModelText as O, vShow as P } from "vue";
const h = (e, t) => {
  const o = e.__vccOpts || e;
  for (const [n, s] of t)
    o[n] = s;
  return o;
}, j = {}, N = {
  role: "alert",
  class: "rounded border border-solid border-sky-700 bg-sky-50 p-4 text-sky-900"
};
function G(e, t) {
  return d(), i("div", N, [
    u(e.$slots, "default")
  ]);
}
const ve = /* @__PURE__ */ h(j, [["render", G]]), J = {}, Q = { class: "inline-flex rounded-full bg-neutral-100 px-2 py-1 text-sm font-medium text-neutral-800" };
function W(e, t) {
  return d(), i("span", Q, [
    u(e.$slots, "default")
  ]);
}
const ye = /* @__PURE__ */ h(J, [["render", W]]), X = {}, Y = {
  type: "button",
  class: "rounded-full border border-solid border-neutral-700 px-7 py-2 disabled:cursor-not-allowed disabled:opacity-50"
};
function Z(e, t) {
  return d(), i("button", Y, [
    u(e.$slots, "default")
  ]);
}
const _e = /* @__PURE__ */ h(X, [["render", Z]]), ee = {}, te = { class: "rounded border border-solid border-neutral-300 bg-white p-4" };
function le(e, t) {
  return d(), i("div", te, [
    u(e.$slots, "default")
  ]);
}
const $e = /* @__PURE__ */ h(ee, [["render", le]]), oe = ["value"], ge = {
  __name: "IiCheckbox",
  props: /* @__PURE__ */ k({
    value: { default: "on" }
  }, {
    modelValue: { type: [Boolean, Array], default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = _(e, "modelValue");
    return (o, n) => g((d(), i("input", {
      "onUpdate:modelValue": n[0] || (n[0] = (s) => t.value = s),
      type: "checkbox",
      value: e.value,
      class: "rounded border border-solid border-neutral-700 disabled:cursor-not-allowed disabled:opacity-50"
    }, null, 8, oe)), [
      [B, t.value]
    ]);
  }
}, ae = ["aria-label"], he = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "IiDialog",
  props: /* @__PURE__ */ k({
    label: { type: String, required: !0 }
  }, {
    modelValue: { type: Boolean, default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = _(e, "modelValue"), o = $(null);
    let n = null, s = !1;
    function c() {
      n instanceof HTMLElement && n.isConnected && n.focus(), n = null;
    }
    function m() {
      const a = o.value;
      a && (t.value && !a.open ? (n = document.activeElement, a.showModal()) : !t.value && a.open && (a.close(), c()));
    }
    function b() {
      var a;
      s || (a = o.value) != null && a.open || (t.value && (t.value = !1), c());
    }
    function r(a) {
      if (a.key === "Escape") {
        a.preventDefault(), a.stopPropagation(), t.value = !1;
        return;
      }
      if (a.key !== "Tab") return;
      const l = [...o.value.querySelectorAll(
        'a[href], button, input:not([type="hidden"]), select, textarea, summary, audio[controls], video[controls], iframe, [contenteditable="true"], [tabindex]'
      )].filter((v) => v.tabIndex >= 0 && !v.matches(":disabled") && v.getClientRects().length && !v.closest("[inert]")).sort((v, x) => (v.tabIndex || 1 / 0) - (x.tabIndex || 1 / 0)), f = l[0], p = l[l.length - 1];
      f ? a.shiftKey && (document.activeElement === f || document.activeElement === o.value) ? (a.preventDefault(), p.focus()) : !a.shiftKey && document.activeElement === p && (a.preventDefault(), f.focus()) : (a.preventDefault(), o.value.focus());
    }
    return T(m), L(t, m, { flush: "post" }), C(() => {
      var a;
      s = !0, (a = o.value) != null && a.open && o.value.close(), c();
    }), (a, l) => (d(), V(K, { to: "body" }, [
      I("dialog", D({
        ref_key: "dialog",
        ref: o
      }, a.$attrs, {
        "aria-label": e.label,
        "aria-modal": "true",
        tabindex: "-1",
        class: "rounded border border-solid border-neutral-300 bg-white p-6 shadow-lg backdrop:bg-black/50",
        onCancel: l[0] || (l[0] = F((f) => t.value = !1, ["prevent"])),
        onClose: b,
        onKeydown: r
      }), [
        u(a.$slots, "default")
      ], 16, ae)
    ]));
  }
}), xe = {
  __name: "IiHeaders",
  props: {
    headingType: {
      type: String,
      default: "1",
      validator: (e) => ["1", "2", "3", "4", "5", "6"].includes(e)
    }
  },
  setup(e) {
    const t = e, o = E(() => `h${t.headingType}`), n = {
      1: "text-3xl",
      2: "text-2xl",
      3: "text-xl",
      4: "text-lg",
      5: "text-base",
      6: "text-base"
    };
    return (s, c) => (d(), V(q(o.value), {
      class: w(["font-bold", n[e.headingType]])
    }, {
      default: A(() => [
        u(s.$slots, "default")
      ]),
      _: 3
    }, 8, ["class"]));
  }
}, ne = ["value"], Ie = {
  __name: "IiInput",
  props: {
    modelValue: {
      type: [String, Number],
      default: ""
    }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const o = t;
    function n(s) {
      s.target.disabled || o("update:modelValue", s.target.value);
    }
    return (s, c) => (d(), i("input", {
      type: "text",
      value: e.modelValue,
      class: "rounded border border-solid border-black p-1 disabled:cursor-not-allowed disabled:opacity-50",
      onInput: n
    }, null, 40, ne));
  }
}, ke = {
  __name: "IiList",
  props: {
    listType: {
      type: String,
      default: "ul",
      validator: (e) => ["ul", "ol"].includes(e)
    },
    hideListStyle: {
      type: Boolean,
      default: !0
    }
  },
  setup(e) {
    return (t, o) => (d(), V(q(e.listType), {
      class: w(["ml-2 text-base font-normal", e.hideListStyle ? "list-none" : e.listType === "ul" ? "list-disc" : "list-decimal"])
    }, {
      default: A(() => [
        u(t.$slots, "default")
      ]),
      _: 3
    }, 8, ["class"]));
  }
}, se = {}, re = { class: "mb-1 text-base font-normal" };
function de(e, t) {
  return d(), i("p", re, [
    u(e.$slots, "default")
  ]);
}
const Ve = /* @__PURE__ */ h(se, [["render", de]]), ie = ["value"], we = {
  __name: "IiRadio",
  props: /* @__PURE__ */ k({
    value: { required: !0 }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = _(e, "modelValue");
    return (o, n) => g((d(), i("input", {
      "onUpdate:modelValue": n[0] || (n[0] = (s) => t.value = s),
      type: "radio",
      value: e.value,
      class: "border border-solid border-neutral-700 disabled:cursor-not-allowed disabled:opacity-50"
    }, null, 8, ie)), [
      [R, t.value]
    ]);
  }
}, Se = {
  __name: "IiSelect",
  props: {
    modelValue: {},
    modelModifiers: {}
  },
  emits: ["update:modelValue"],
  setup(e) {
    const t = _(e, "modelValue");
    return (o, n) => g((d(), i("select", {
      "onUpdate:modelValue": n[0] || (n[0] = (s) => t.value = s),
      class: "rounded border border-solid border-neutral-700 p-1 disabled:cursor-not-allowed disabled:opacity-50"
    }, [
      u(o.$slots, "default")
    ], 512)), [
      [U, t.value]
    ]);
  }
}, ue = ["aria-label"], ce = ["id", "aria-controls", "aria-selected", "tabindex", "disabled", "onClick", "onKeydown"], fe = ["id", "aria-labelledby", "hidden"], Me = {
  __name: "IiTabs",
  props: /* @__PURE__ */ k({
    id: { type: String, required: !0 },
    label: { type: String, required: !0 },
    tabs: { type: Array, required: !0 }
  }, {
    modelValue: { type: String, required: !0 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, o = _(e, "modelValue"), n = $(null);
    function s(r) {
      return `${t.id}-tab-${r.id}`;
    }
    function c(r) {
      return `${t.id}-panel-${r.id}`;
    }
    function m(r) {
      r.disabled || (o.value = r.id);
    }
    async function b(r, a) {
      var x;
      const l = t.tabs.filter((y) => !y.disabled);
      if (!l.length) return;
      const f = l.findIndex((y) => y.id === a.id);
      let p;
      if (r.key === "ArrowRight") p = l[(f + 1) % l.length];
      else if (r.key === "ArrowLeft") p = l[(f - 1 + l.length) % l.length];
      else if (r.key === "Home") p = l[0];
      else if (r.key === "End") p = l[l.length - 1];
      else return;
      r.preventDefault(), m(p), await z();
      const v = ((x = n.value) == null ? void 0 : x.querySelectorAll('[role="tab"]')) || [];
      for (const y of v)
        y.id === s(p) && y.focus();
    }
    return (r, a) => (d(), i("div", null, [
      I("div", {
        ref_key: "tablist",
        ref: n,
        role: "tablist",
        "aria-label": e.label,
        class: "flex border-b border-solid border-neutral-300"
      }, [
        (d(!0), i(S, null, M(e.tabs, (l) => (d(), i("button", {
          id: s(l),
          key: l.id,
          type: "button",
          role: "tab",
          "aria-controls": c(l),
          "aria-selected": o.value === l.id,
          tabindex: o.value === l.id ? 0 : -1,
          disabled: l.disabled,
          class: w(["border-0 border-b-2 border-solid px-4 py-2 disabled:cursor-not-allowed disabled:opacity-50", o.value === l.id ? "border-neutral-900 font-bold" : "border-transparent"]),
          onClick: (f) => m(l),
          onKeydown: (f) => b(f, l)
        }, H(l.label), 43, ce))), 128))
      ], 8, ue),
      (d(!0), i(S, null, M(e.tabs, (l) => (d(), i("div", {
        id: c(l),
        key: l.id,
        role: "tabpanel",
        "aria-labelledby": s(l),
        hidden: o.value !== l.id,
        tabindex: "0",
        class: "py-4"
      }, [
        u(r.$slots, l.id, { tab: l })
      ], 8, fe))), 128))
    ]));
  }
}, Te = {
  __name: "IiTextarea",
  props: {
    modelValue: { type: String, default: "" },
    modelModifiers: {}
  },
  emits: ["update:modelValue"],
  setup(e) {
    const t = _(e, "modelValue");
    return (o, n) => g((d(), i("textarea", {
      "onUpdate:modelValue": n[0] || (n[0] = (s) => t.value = s),
      class: "rounded border border-solid border-neutral-700 p-1 disabled:cursor-not-allowed disabled:opacity-50"
    }, null, 512)), [
      [O, t.value]
    ]);
  }
}, be = ["aria-describedby"], pe = ["id"], Ce = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "IiTooltip",
  props: {
    id: { type: String, required: !0 }
  },
  setup(e) {
    const t = $(!1), o = $(!1), n = $(!1), s = E(() => (t.value || o.value) && !n.value);
    function c() {
      !t.value && !o.value && (n.value = !1);
    }
    function m(b) {
      b.key === "Escape" && s.value && (n.value = !0);
    }
    return T(() => document.addEventListener("keydown", m)), C(() => document.removeEventListener("keydown", m)), (b, r) => (d(), i("span", {
      class: "relative inline-flex",
      onMouseenter: r[0] || (r[0] = (a) => t.value = !0),
      onMouseleave: r[1] || (r[1] = (a) => {
        t.value = !1, c();
      }),
      onFocusin: r[2] || (r[2] = (a) => o.value = !0),
      onFocusout: r[3] || (r[3] = (a) => {
        o.value = !1, c();
      })
    }, [
      I("button", D(b.$attrs, {
        type: "button",
        "aria-describedby": e.id,
        class: "cursor-help underline decoration-dotted"
      }), [
        u(b.$slots, "trigger")
      ], 16, be),
      g(I("span", {
        id: e.id,
        role: "tooltip",
        class: "absolute bottom-full left-0 z-10 rounded bg-neutral-900 px-2 py-1 text-sm text-white"
      }, [
        u(b.$slots, "default")
      ], 8, pe), [
        [P, s.value]
      ])
    ], 32));
  }
});
export {
  ve as IiAlert,
  ye as IiBadge,
  _e as IiButton,
  $e as IiCard,
  ge as IiCheckbox,
  he as IiDialog,
  xe as IiHeaders,
  Ie as IiInput,
  ke as IiList,
  Ve as IiParagraph,
  we as IiRadio,
  Se as IiSelect,
  Me as IiTabs,
  Te as IiTextarea,
  Ce as IiTooltip
};
