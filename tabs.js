'use strict';

class TabsManual {
  constructor(groupNode) {
    this.tablistNode = groupNode;
    this.tabs = Array.from(this.tablistNode.querySelectorAll('[role=tab]'));
    this.tabpanels = [];
    this.firstTab = this.tabs[0];
    this.lastTab = this.tabs[this.tabs.length - 1];

    for (let i = 0; i < this.tabs.length; i++) {
      let tab = this.tabs[i];
      let tabpanel = document.getElementById(tab.getAttribute('aria-controls'));

      tab.tabIndex = -1;
      tab.setAttribute('aria-selected', 'false');
      this.tabpanels.push(tabpanel);

      tab.addEventListener('keydown', this.onKeydown.bind(this));
      tab.addEventListener('click', this.onClick.bind(this));
    }

    this.setSelectedTab(this.firstTab);
  }

  setSelectedTab(currentTab) {
    for (let i = 0; i < this.tabs.length; i++) {
      let tab = this.tabs[i];
      if (currentTab === tab) {
        tab.setAttribute('aria-selected', 'true');
        tab.removeAttribute('tabindex');
        this.tabpanels[i].classList.remove('is-hidden');
      } else {
        tab.setAttribute('aria-selected', 'false');
        tab.tabIndex = -1;
        this.tabpanels[i].classList.add('is-hidden');
      }
    }
  }

  moveFocusToTab(currentTab) {
    currentTab.focus();
  }

  moveFocusToPreviousTab(currentTab) {
    if (currentTab === this.firstTab) {
      this.moveFocusToTab(this.lastTab);
    } else {
      let index = this.tabs.indexOf(currentTab);
      this.moveFocusToTab(this.tabs[index - 1]);
    }
  }

  moveFocusToNextTab(currentTab) {
    if (currentTab === this.lastTab) {
      this.moveFocusToTab(this.firstTab);
    } else {
      let index = this.tabs.indexOf(currentTab);
      this.moveFocusToTab(this.tabs[index + 1]);
    }
  }

  onKeydown(event) {
    let tgt = event.currentTarget;
    let flag = false;

    switch (event.key) {
      case 'ArrowLeft':
        this.moveFocusToPreviousTab(tgt);
        flag = true;
        break;
      case 'ArrowRight':
        this.moveFocusToNextTab(tgt);
        flag = true;
        break;
      case 'Home':
        this.moveFocusToTab(this.firstTab);
        flag = true;
        break;
      case 'End':
        this.moveFocusToTab(this.lastTab);
        flag = true;
        break;
    }

    if (flag) {
      event.preventDefault();
    }
  }

  onClick(event) {
    this.setSelectedTab(event.currentTarget);
  }
}

window.addEventListener('load', function () {
  let tablists = document.querySelectorAll('[role=tablist].manual');
  for (let i = 0; i < tablists.length; i++) {
    new TabsManual(tablists[i]);
  }
});