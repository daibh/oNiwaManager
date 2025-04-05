import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, inject } from "@angular/core";
import { ReactiveFormsModule } from "@angular/forms";
import { AbstractFormControl } from "@share/components";
import { EditorView, basicSetup } from "codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { autocompletion } from '@codemirror/autocomplete';
import { EditorState } from '@codemirror/state';
import { isDefined } from "@share/operators";

const customTheme = () => EditorView.theme({
  '&': { height: '232px' }, // Adjust height for 10 rows (approx)
  '.cm-scroller': {
    overflow: 'auto',
    outline: '1px dotted #212121'
  }
});

@Component({
  selector: 'onw-ctrl-editor',
  template: ``,
  imports: [
    ReactiveFormsModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EditorControl extends AbstractFormControl<string> {
  private readonly _cdr = inject(ChangeDetectorRef);
  private readonly _nativeElement = inject(ElementRef).nativeElement;

  readonly editor: EditorView;

  constructor() {
    super();

    const updateValueAndValidity = (newValue: string): void => {
      if (!isDefined(this.onChange) || newValue === this.value)
        return;

      this.value = newValue;
      this.onChange(newValue);
      this.onTouched();
    }

    const updateListener = EditorView.updateListener.of((update) => {
      if (update.docChanged) {
        updateValueAndValidity(update.state.doc.toString());
      }
    });

    const startState = EditorState.create({
      doc: '',
      extensions: [
        basicSetup,
        javascript(),
        customTheme(),
        autocompletion(),
        updateListener
      ]
    })

    this.editor = new EditorView({
      state: startState,
      parent: this._nativeElement
    });
  }

  override writeValue(obj: string): void {
    super.writeValue(obj);

    this.editor.dispatch({ changes: { from: 0, to: this.editor.state.doc.length, insert: obj } });
    this._cdr.markForCheck();
  }
}