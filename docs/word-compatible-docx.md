---
name: word-compatible-docx
description: |
  Create or edit Microsoft Word DOCX files with a compatibility pass that prevents Word open errors, including documents stored in OneDrive or other synced folders.
---

# Word-Compatible DOCX

Use this skill whenever creating or materially editing a `.docx` file intended for Microsoft Word.

## Required workflow

1. Create or edit the document using the appropriate document workflow.
2. Validate the OOXML package with `unzip -t` and render it for visual QA.
3. Round-trip through LibreOffice headless into a separate output path:

   ```bash
   soffice --headless --convert-to docx --outdir /tmp/word-compatible input.docx
   ```

4. Validate and render the round-tripped DOCX again.
5. Test opening the round-tripped file with Microsoft Word when available. “Compatibility Mode” is acceptable; an error dialog is not.
6. Keep the pre-round-trip file as a clearly named backup when replacing an existing deliverable.

## Boundaries

- Test a copy outside OneDrive before attributing a failure to OneDrive.
- Do not claim the exact offending XML element unless it has been isolated.
- Preserve Thai font settings and run the Thai DOCX verification workflow for Thai documents.
