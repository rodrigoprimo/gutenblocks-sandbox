(function ($) {
    "use strict";
    let file = '';
    let importedCount = 0;
    let updatedCount = 0;
    let errorsCount = 0;

    const progressContainer = document.getElementById('progressContainer');
    const progressBar = document.getElementById('progressBar');
    const importResult = document.getElementById('csv-import-result');
    const csvImportError = document.getElementById('csv-import-error');
    let importButton = document.getElementById('csv-import-continue');

    function checkFormValidity() {
        var fileSelected = document.getElementById('import').files[0];
        if (fileSelected) {
            importButton.disabled = false;
        } else {
            importButton.disabled = true;
        }
    }

    document.addEventListener('DOMContentLoaded', function () {
        document.body.addEventListener('change', function (event) {
            if ((event.target && event.target.id === 'import') || (event.target && event.target.name === 'import_type')) {
                checkFormValidity();
            }
        });

        if (importButton) {
            importButton.addEventListener('click', function (e) {
                e.preventDefault();
                this.disabled = true;
                var mainElement = this.closest('.import-csv-container');
                var fileInput = document.getElementById('import').files[0];

                if (!fileInput) {
                    mainElement.querySelector('.file-upload .error').style.display = 'block';
                    return false;
                } else {
                    mainElement.querySelector('.file-upload .error').style.display = 'none';
                }

                var formData = new FormData();
                formData.append('action', 'csv_upload');
                formData.append('nonce', csvImport.csv_upload_nonce);
                formData.append('import', fileInput);

                $.ajax({
                    url: csvImport.ajax_url,
                    type: 'POST',
                    data: formData,
                    processData: false,
                    contentType: false,
                    beforeSend: function () {
                        csvImportError.style.display = 'none';
                        csvImportError.innerHTML = '';
                        importResult.querySelector('.imported.import-result ul').innerHTML = '';
                        importResult.querySelector('.errors.import-result ul').innerHTML = '';
                        importResult.querySelector('.imported.import-result').style.display = 'none';
                        progressContainer.style.display = 'block';
                        progressBar.style.width = '1%';
                        importedCount = 0;
                        updatedCount = 0;
                        errorsCount = 0;
                        importResult.querySelector('.imported.import-result').style.display = 'none';
                        importResult.querySelector('.errors.import-result').style.display = 'none';
                    },
                    success: function (response) {
                        if (response.success) {
                            if (response.data.file) {
                                file = response.data.file;
                                csvImportStart();
                            }
                        } else {
                            csvImportError.textContent = response.data.message;
                            csvImportError.style.display = 'block';
                        }
                    },
                    error: function () {
                        csvImportError.textContent = 'An error occurred.';
                        csvImportError.style.display = 'block';
                    }
                });
            });
        }
    });

    function csvImportStart() {
        if (!file) {
            csvImportError.textContent = 'File was not uploaded properly. Please try again.';
            csvImportError.style.display = 'block';
            return;
        }

        var formData = new FormData();
        formData.append('nonce', csvImport.csv_import_nonce);
        formData.append('action', 'csv_import');
        formData.append('file', file);
        formData.append('file_position', 0);
        formData.append('processed_rows', 0);

        importProcess(formData);
    }

    function importProcess(formData) {
        $.ajax({
            url: csvImport.ajax_url,
            type: 'POST',
            data: formData,
            processData: false,
            contentType: false,
            success: function (response) {
                if (response.success) {
                    if (response.data.file_position) {
                        formData.set('file_position', response.data.file_position);
                        formData.set('processed_rows', response.data.processed_rows || 0);

                        if (response.data.importStatus === 'continue') {
                            importProcess(formData);
                        }

                        if (response.data.mappingErrors && response.data.mappingErrors.length > 0) {
                            response.data.mappingErrors.forEach(function (error) {
                                const errorParagraph = document.createElement('p');
                                errorParagraph.textContent = error;
                                csvImportError.appendChild(errorParagraph);
                                csvImportError.style.display = 'block';
                            });
                        }

                        if (response.data.progress) {
                            progressContainer.style.display = 'block';
                            progressBar.style.width = response.data.progress + '%';

                            if (parseInt(response.data.progress, 10) === 100) {
                                document.getElementById('csv-import-form').reset();
                            }
                        }

                        if (response.data.importResult) {
                            if (response.data.importResult.imported && response.data.importResult.imported.length > 0) {
                                importedCount += response.data.importResult.imported.length;
                                importResult.querySelector('.imported.import-result').style.display = 'block';
                                importResult.querySelector('.imported.import-result h3').textContent = 'Imported ' + importedCount;
                            }
                            if (response.data.importResult.updated && response.data.importResult.updated.length > 0) {
                                updatedCount += response.data.importResult.updated.length;
                                importResult.querySelector('.updates.import-result').style.display = 'block';
                                importResult.querySelector('.updates.import-result h3').textContent = 'Updated ' + updatedCount;
                            }
                            if (response.data.importResult.errors && response.data.importResult.errors.length > 0) {
                                errorsCount += response.data.importResult.errors.length;
                                importResult.querySelector('.errors.import-result').style.display = 'block';
                                importResult.querySelector('.errors.import-result h3').textContent = 'Errors ' + errorsCount;

                                const errorsList = importResult.querySelector('.errors.import-result ul');
                                response.data.importResult.errors.forEach(function (error) {
                                    const li = document.createElement('li');
                                    li.textContent = error;
                                    errorsList.appendChild(li);
                                });
                            }
                        }
                    }
                } else {
                    csvImportError.textContent = response.data.message;
                    csvImportError.style.display = 'block';
                }
            },
            error: function () {
                csvImportError.textContent = 'An error occurred.';
                csvImportError.style.display = 'block';
            }
        });
    }

    $('.import-result h3').on('click', function () {
        $(this).next('ul').slideToggle(300);
        $(this).closest('.import-result').toggleClass('closed');
    });
})(jQuery);
