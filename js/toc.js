/**
 * @file
 * Initialize TOC
 *
 */
(($, Drupal) => {
  let tocInitialized = false;

  Drupal.behaviors.clarin_theme_toc = {
    attach: function attach(context) {
      if (tocInitialized || context !== document) {
        return;
      }

      $(function initToc() {
        if (tocInitialized) {
          return;
        }

        const navSelector = "#toc";
        const scopeSelector = "#tocscope";
        const $nav = $(navSelector, context);
        const $scope = $(scopeSelector, context);
        const scrollElem = document.querySelector(scopeSelector);

        if (!$nav.length || !$scope.length || !scrollElem) {
          return;
        }

        tocInitialized = true;

        Toc.init({ $nav, $scope });

        if (window.bootstrap && bootstrap.ScrollSpy) {
          bootstrap.ScrollSpy.getOrCreateInstance(scrollElem).refresh();
        }
      });
    }
  };
})(jQuery, Drupal);
