import os
import zipfile

def create_project_zip(source_dir, output_filename):
    # Directories and file types to ignore
    exclude_dirs = {'.venv', '__pycache__', 'hf_cache', 'node_modules', 'dist', '.git'}
    exclude_exts = {'.db', '.sqlite3', '.pyc', '.pyo', '.pyd', '.exe'}
    exclude_files = {'.env', 'medcore_dump.sql'}

    with zipfile.ZipFile(output_filename, 'w', zipfile.ZIP_DEFLATED) as zipf:
        for root, dirs, files in os.walk(source_dir):
            # Modify dirs in-place to skip excluded directories entirely
            dirs[:] = [d for d in dirs if d not in exclude_dirs]

            for file in files:
                # Check for excluded extensions and specific files
                _, ext = os.path.splitext(file)
                if ext in exclude_exts or file in exclude_files or file == os.path.basename(output_filename):
                    continue

                file_path = os.path.join(root, file)
                # Ensure we don't accidentally zip the script itself if run outside
                if file_path == os.path.abspath(__file__):
                    continue

                # Create relative path for ZIP
                rel_path = os.path.relpath(file_path, source_dir)
                print(f"Adding: {rel_path}")
                zipf.write(file_path, rel_path)

if __name__ == "__main__":
    source_directory = "c:/Users/Atharva/OneDrive/Desktop/ADR"
    output_zip = "c:/Users/Atharva/OneDrive/Desktop/ADR_Project_Upload.zip"
    print(f"Creating zip file at {output_zip}...")
    create_project_zip(source_directory, output_zip)
    print("Zip file created successfully!")
