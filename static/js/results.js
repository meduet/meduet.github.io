(() => {
  "use strict";
  const data = window.MEDUET_RESULTS;
  if (!data?.tasks?.length) return;
  const table = document.getElementById("results-table");
  const state = { task: data.tasks[0].id, dataset: data.tasks[0].datasets[0].id };
  const remembered = {};
  const el = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  };
  function controls(hostId, items, current, select) {
    const host = document.getElementById(hostId);
    host.replaceChildren(...items.map(item => {
      const button = el("button", item.label);
      button.type = "button";
      button.dataset.value = item.id;
      button.setAttribute("aria-pressed", String(item.id === current));
      button.setAttribute("aria-controls", "results-table");
      button.addEventListener("click", () => {
        if (item.id === current) return;
        select(item.id);
        render(true);
        Array.from(host.children).find(b => b.dataset.value === item.id)?.focus({ preventScroll: true });
      });
      return button;
    }));
  }
  function render(announce = false) {
    const task = data.tasks.find(item => item.id === state.task);
    const dataset = task.datasets.find(item => item.id === state.dataset);
    controls("task-controls", data.tasks, state.task, id => {
      remembered[state.task] = state.dataset;
      state.task = id;
      state.dataset = remembered[id] || data.tasks.find(item => item.id === id).datasets[0].id;
    });
    controls("dataset-controls", task.datasets, state.dataset, id => { state.dataset = id; });
    const context = `${dataset.title} · ${dataset.label}`;
    document.getElementById("results-context").textContent = dataset.label;
    document.getElementById("results-description").textContent = dataset.metric;
    table.caption.textContent = `${context}. Source: TIP Table ${dataset.sourceTable}.`;
    const head = el("tr");
    const name = el("th", "Method"); name.scope = "col"; head.append(name);
    dataset.columns.forEach(column => {
      const th = el("th", column.label + " "); th.scope = "col";
      const direction = el("span", column.direction === "min" ? "↓" : "↑", "metric-direction");
      direction.title = column.direction === "min" ? "Lower is better" : "Higher is better";
      th.append(direction); head.append(th);
    });
    table.tHead.replaceChildren(head);
    const best = dataset.columns.map((column, i) => {
      const values = dataset.rows.map(row => row.values[i]).filter(Number.isFinite);
      return column.direction === "min" ? Math.min(...values) : Math.max(...values);
    });
    const groups = [];
    let groupName, body, rowIndex = 0;
    dataset.rows.forEach(row => {
      if (row.group !== groupName) {
        groupName = row.group; rowIndex = 0;
        body = el("tbody", undefined, "results-group");
        const heading = el("tr", undefined, "group-heading");
        const th = el("th"); th.scope = "rowgroup"; th.colSpan = dataset.columns.length + 1;
        th.append(el("span", groupName, "group-label")); heading.append(th); body.append(heading); groups.push(body);
      }
      const tr = el("tr", undefined, "data-row");
      if (rowIndex++ % 2 === 0) tr.classList.add("stripe");
      if (row.ours) tr.classList.add("ours");
      const method = el("th", row.method); method.scope = "row";
      // Training length is explicit in the data's CT method labels.
      tr.append(method);
      row.display.forEach((value, i) => {
        const td = el("td");
        td.append(el(row.values[i] === best[i] ? "strong" : "span", value));
        tr.append(td);
      });
      body.append(tr);
    });
    Array.from(table.tBodies).forEach(body => body.remove()); table.append(...groups);
    document.querySelector(".results-table-scroll").scrollLeft = 0;
    if (announce) document.getElementById("results-status").textContent = `${context}. ${dataset.rows.length} methods shown.`;
  }
  render();
})();
