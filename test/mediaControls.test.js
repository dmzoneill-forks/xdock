import {describe, expect, jest, test} from '@jest/globals';

import {Clutter} from '../dependencies/gi.js';
import {MediaControlsOverlay} from '../widgets/mediaControls.js';

Clutter.BUTTON_SECONDARY = 3;

const makeSource = () => ({
    app: {id: 'org.example.Player'},
    get_stage: () => ({}),
    get_transformed_position: () => [100, 100],
    get_transformed_size: () => [48, 48],
    popupMenu: jest.fn(),
});

describe('MediaControlsOverlay pointer handling', () => {
    test('opens the source menu for a secondary click', () => {
        const source = makeSource();
        const overlay = new MediaControlsOverlay(source);
        const forceHide = jest.spyOn(overlay, 'forceHide');

        const result = overlay._onButtonPress({
            get_button: () => Clutter.BUTTON_SECONDARY,
        });

        expect(result).toBe(Clutter.EVENT_STOP);
        expect(forceHide).toHaveBeenCalled();
        expect(source.popupMenu).toHaveBeenCalled();
    });

    test('propagates non-secondary clicks', () => {
        const source = makeSource();
        const overlay = new MediaControlsOverlay(source);

        const result = overlay._onButtonPress({get_button: () => Clutter.BUTTON_PRIMARY});

        expect(result).toBe(Clutter.EVENT_PROPAGATE);
        expect(source.popupMenu).not.toHaveBeenCalled();
    });
});
