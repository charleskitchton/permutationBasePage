
  window.MathJax = {
        options: {
          enableMenu: true            // right-click context menu
        },
        chtml: {
          displayOverflow: 'linebreak', // display equations wrap instead of overflowing
          linebreaks: {
            inline: true,             // allow breaking
            width: '100%',            // break to fit the container width
            lineleading: 0.2
          }
        }
      };

         // Re-typeset when the width changes (rotation, resizing the window/devtools)
      (function () {
        var t, lastW = window.innerWidth;
        window.addEventListener('resize', function () {
          clearTimeout(t);
          t = setTimeout(function () {
            if (window.innerWidth === lastW || !window.MathJax || !MathJax.startup) return;
            lastW = window.innerWidth;
            MathJax.startup.promise = MathJax.startup.promise.then(function () {
              MathJax.startup.document.state(0);
              return MathJax.typesetPromise();
            });
          }, 150);
        });
      })();

      