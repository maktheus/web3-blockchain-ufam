LATEX=pdflatex
REPORT=reports/latex/web3-study-report.tex
OUTDIR=reports/pdf
TEXMFVAR=$(CURDIR)/reports/texmf-var

.PHONY: pdf clean

pdf:
	mkdir -p $(OUTDIR)
	mkdir -p $(TEXMFVAR)
	TEXMFVAR=$(TEXMFVAR) VARTEXFONTS=$(TEXMFVAR)/fonts $(LATEX) -interaction=nonstopmode -halt-on-error -output-directory=$(OUTDIR) $(REPORT)
	TEXMFVAR=$(TEXMFVAR) VARTEXFONTS=$(TEXMFVAR)/fonts $(LATEX) -interaction=nonstopmode -halt-on-error -output-directory=$(OUTDIR) $(REPORT)

clean:
	rm -f $(OUTDIR)/*.aux $(OUTDIR)/*.log $(OUTDIR)/*.out $(OUTDIR)/*.toc $(OUTDIR)/*.fls $(OUTDIR)/*.fdb_latexmk
