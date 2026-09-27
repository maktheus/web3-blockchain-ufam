LATEX=pdflatex
REPORT=reports/latex/web3-study-report.tex
OUTDIR=reports/pdf
TEXMFVAR=$(CURDIR)/reports/texmf-var

.PHONY: pdf activity-pdfs clean

pdf:
	mkdir -p $(OUTDIR)
	mkdir -p $(TEXMFVAR)
	TEXMFVAR=$(TEXMFVAR) VARTEXFONTS=$(TEXMFVAR)/fonts $(LATEX) -interaction=nonstopmode -halt-on-error -output-directory=$(OUTDIR) $(REPORT)
	TEXMFVAR=$(TEXMFVAR) VARTEXFONTS=$(TEXMFVAR)/fonts $(LATEX) -interaction=nonstopmode -halt-on-error -output-directory=$(OUTDIR) $(REPORT)

activity-pdfs:
	node scripts/generate-activity-reports.js

clean:
	rm -f $(OUTDIR)/*.aux $(OUTDIR)/*.log $(OUTDIR)/*.out $(OUTDIR)/*.toc $(OUTDIR)/*.fls $(OUTDIR)/*.fdb_latexmk
	rm -f reports/activities/pdf/*.aux reports/activities/pdf/*.log reports/activities/pdf/*.out reports/activities/pdf/*.toc
