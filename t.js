// Lampa: only TMDB images go via own proxy (nginx on VPS :8899); API stays on Lampa's built-in proxy
(function(){var P='http://204.168.133.255:8899',n=0,t=setInterval(function(){if(window.Lampa&&Lampa.TMDB){Lampa.TMDB.image=function(u){return P+'/img/'+u};if(++n>60)clearInterval(t)}},500)})();
