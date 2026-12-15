import { test, expect } from '../framework/fixtures.js';

test.describe('absolute-position highlighting:', () => {
    test('verify absolute position wrappers are correctly classified', async ({ viewerPage }) => {
        await viewerPage.navigateToViewer('absolute_position_highlighting.zip');
        await expect(viewerPage.page.locator('#ixv')).toHaveClass(/post-processing-complete/);

        const frame = viewerPage.docFrame.getDocumentIframe();
        await expect(frame.locator('.ixbrl-element.ixbrl-contains-absolute.ixbrl-no-highlight')).toHaveCount(100);
        await expect(frame.locator('.ixbrl-sub-element.ixbrl-contains-absolute.ixbrl-no-highlight')).toHaveCount(9900);
        await expect(frame.locator('.ixbrl-sub-element:not(.ixbrl-no-highlight)')).toHaveCount(100);

        const text = frame.getByText('99', { exact: true });
        const container = text.locator('..');
        await text.hover();
        await expect(text).toHaveCSS('outline-style', 'dashed');
        await expect(container).toHaveCSS('outline-style', 'none');

        await text.click();
        await expect(text).toHaveCSS('outline-style', 'solid');
        await expect(container).toHaveCSS('outline-style', 'none');
    });
});
