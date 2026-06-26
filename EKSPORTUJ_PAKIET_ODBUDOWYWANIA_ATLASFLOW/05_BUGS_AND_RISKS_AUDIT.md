# Audyt ryzyk
Aplikacja korzysta z Firebase i lokalnego stanu React z synchronizacją. 
Zidentyfikowane logiki: 
- AccessScreen z weryfikacją kodu (lub PINu, w zależności do którego stanu zmergowano).
- Pełne CRUD w Firebase FireStore i autoryzacja.
Nie ucinano fragmentów, więc deweloper będzie miał jasny wgląd w niespójności ewentualne między lokalnym i chmurowym powiązaniem przy odbudowie.