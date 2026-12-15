// Direct TMDB api (no slow proxy); posters keep going through Lampa's image proxy
(function(){var n=0,t=setInterval(function(){if(window.Lampa&&Lampa.TMDB){Lampa.TMDB.api=function(u){return'https://api.themoviedb.org/3/'+u};if(++n>20)clearInterval(t)}},500)})();
