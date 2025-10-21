import { Pipe, PipeTransform } from '@angular/core';
import { IDevice, IDeviceProcess } from '../../protected.model';
import { isDefined } from '@share/operators';

@Pipe({
  name: 'state',
  standalone: true,
})
export class DeviceStatePipe implements PipeTransform {

  transform(value: IDevice, collection: IDeviceProcess[]): string {
    const process = collection.find((item) => item.clientId === value.clientId && item.deviceName === value.name);
    return isDefined(process) ? isDefined(process.connectionId) ? 'Connected' : 'Openning' : 'Disconnected';
  }
}