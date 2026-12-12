<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Tag</title>
<script>
    <?php $ver = rand(); ?>
    window.__DEV_BUILD__ = <?php echo $ver; ?>;
</script>
<link rel="stylesheet" href="css/tokens.css?v=<?php echo $ver; ?>">
<link rel="stylesheet" href="css/index.css?v=<?php echo $ver; ?>">
<script src="js/lucide.js"></script>
<script type="module" src="dist/components/tag/uds-tag.js?v=<?php echo $ver; ?>"></script>
<script defer src="js/tag-schema.js?v=<?php echo $ver; ?>"></script>
<script defer src="js/index.js?v=<?php echo $ver; ?>"></script>
</head>

<body id="page-tag">
    <div class="flex-table">
        <div class="row header" data-row="types">
            <div class="cell row-title"></div>

            <div class="group" data-group="primary">
                <div class="overtitle">Primary</div>
                <div class="cell" data-cell="small"></div>
                <div class="cell" data-cell="medium"></div>
                <div class="cell" data-cell="large"></div>
            </div>

            <div class="group" data-group="secondary">
                <div class="overtitle">Secondary</div>
                <div class="cell" data-cell="small"></div>
                <div class="cell" data-cell="medium"></div>
                <div class="cell" data-cell="large"></div>
            </div>
        </div>

        <div class="row header" data-row="sizes">
            <div class="cell row-title"></div>

            <div class="group" data-group="primary">
                <div class="cell" data-cell="small">Small</div>
                <div class="cell" data-cell="medium">Medium</div>
                <div class="cell" data-cell="large">Large</div>
            </div>

            <div class="group" data-group="secondary">
                <div class="cell" data-cell="small">Small</div>
                <div class="cell" data-cell="medium">Medium</div>
                <div class="cell" data-cell="large">Large</div>
            </div>
        </div>

        <!-- Fill -->
        <div class="period" data-period="fill">
            <div class="row">
                <div class="cell row-title">Fill</div>

                <div class="group" data-group="primary">
                    <div class="cell" data-cell="small">
                        <uds-tag type="primary" size="small" variant="fill" removable>
                            <span slot="title">Title:</span>
                            <i slot="icon" data-lucide="tag"></i>
                            Label
                        </uds-tag>
                    </div>
                    <div class="cell" data-cell="medium">
                        <uds-tag type="primary" size="medium" variant="fill" removable>
                            <span slot="title">Title:</span>
                            <i slot="icon" data-lucide="tag"></i>
                            Label
                        </uds-tag>
                    </div>
                    <div class="cell" data-cell="large">
                        <uds-tag type="primary" size="large" variant="fill" removable>
                            <span slot="title">Title:</span>
                            <i slot="icon" data-lucide="tag"></i>
                            Label
                        </uds-tag>
                    </div>
                </div>

                <div class="group" data-group="secondary">
                    <div class="cell" data-cell="small">
                        <uds-tag type="secondary" size="small" variant="fill" removable>
                            <span slot="title">Title:</span>
                            <i slot="icon" data-lucide="tag"></i>
                            Label
                        </uds-tag>
                    </div>
                    <div class="cell" data-cell="medium">
                        <uds-tag type="secondary" size="medium" variant="fill" removable>
                            <span slot="title">Title:</span>
                            <i slot="icon" data-lucide="tag"></i>
                            Label
                        </uds-tag>
                    </div>
                    <div class="cell" data-cell="large">
                        <uds-tag type="secondary" size="large" variant="fill" removable>
                            <span slot="title">Title:</span>
                            <i slot="icon" data-lucide="tag"></i>
                            Label
                        </uds-tag>
                    </div>
                </div>
            </div>
        </div>

        <!-- Outline -->
        <div class="period" data-period="outline">
            <div class="row">
                <div class="cell row-title">Outline</div>

                <div class="group" data-group="primary">
                    <div class="cell" data-cell="small">
                        <uds-tag type="primary" size="small" variant="outline" removable>
                            <span slot="title">Title:</span>
                            <i slot="icon" data-lucide="tag"></i>
                            Label
                        </uds-tag>
                    </div>
                    <div class="cell" data-cell="medium">
                        <uds-tag type="primary" size="medium" variant="outline" removable>
                            <span slot="title">Title:</span>
                            <i slot="icon" data-lucide="tag"></i>
                            Label
                        </uds-tag>
                    </div>
                    <div class="cell" data-cell="large">
                        <uds-tag type="primary" size="large" variant="outline" removable>
                            <span slot="title">Title:</span>
                            <i slot="icon" data-lucide="tag"></i>
                            Label
                        </uds-tag>
                    </div>
                </div>

                <div class="group" data-group="secondary">
                    <div class="cell" data-cell="small">
                        <uds-tag type="secondary" size="small" variant="outline" removable>
                            <span slot="title">Title:</span>
                            <i slot="icon" data-lucide="tag"></i>
                            Label
                        </uds-tag>
                    </div>
                    <div class="cell" data-cell="medium">
                        <uds-tag type="secondary" size="medium" variant="outline" removable>
                            <span slot="title">Title:</span>
                            <i slot="icon" data-lucide="tag"></i>
                            Label
                        </uds-tag>
                    </div>
                    <div class="cell" data-cell="large">
                        <uds-tag type="secondary" size="large" variant="outline" removable>
                            <span slot="title">Title:</span>
                            <i slot="icon" data-lucide="tag"></i>
                            Label
                        </uds-tag>
                    </div>
                </div>
            </div>
        </div>
    </div>
</body>
</html>
