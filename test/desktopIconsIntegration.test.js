import {jest} from '@jest/globals';

const extensionManager = {
    connect: jest.fn(() => 1),
    disconnect: jest.fn(),
    getUuids: jest.fn(() => []),
    lookup: jest.fn(() => null),
};

jest.unstable_mockModule('resource:///org/gnome/shell/ui/main.js', () => ({
    extensionManager,
}));

jest.unstable_mockModule('gi://GLib', () => ({
    default: {
        PRIORITY_DEFAULT: 0,
        SOURCE_REMOVE: false,
        timeout_add: (_priority, _milliseconds, callback) => {
            callback();
            return 1;
        },
        source_remove: jest.fn(),
    },
}));

describe('DesktopIconsUsableAreaClass', () => {
    test('preserves margins across an extension lifecycle', async () => {
        const {DesktopIconsUsableAreaClass} = await import('../features/desktopIconsIntegration.js');

        const extension = {uuid: 'xdock.test'};
        const first = new DesktopIconsUsableAreaClass(extension);
        first.setMargins(0, 0, 42, 0, 0);
        first.destroy();

        const second = new DesktopIconsUsableAreaClass(extension);
        expect(second._margins).toEqual({0: {top: 0, bottom: 42, left: 0, right: 0}});
        second.destroy();
    });
});
