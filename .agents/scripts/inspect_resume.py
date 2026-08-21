import fitz
from pathlib import Path

pdf_path = Path("attached_assets/GeetikaH_1787355476495.pdf")
output_dir = Path(".agents/outputs/resume")
output_dir.mkdir(parents=True, exist_ok=True)

doc = fitz.open(pdf_path)
print(f"pages={doc.page_count}")
print(f"metadata={doc.metadata}")

for index, page in enumerate(doc):
    text = page.get_text()
    print(f"\n--- PAGE {index + 1} TEXT ---\n{text}")
    pix = page.get_pixmap(matrix=fitz.Matrix(2, 2), alpha=False)
    pix.save(output_dir / f"page-{index + 1}.png")
    for image_index, image in enumerate(page.get_images(full=True)):
        xref = image[0]
        extracted = doc.extract_image(xref)
        image_path = output_dir / f"page-{index + 1}-image-{image_index + 1}.{extracted['ext']}"
        image_path.write_bytes(extracted["image"])
        print(f"embedded_image={image_path}")