import { AfterViewInit, Component, OnDestroy, NgZone, inject } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { chevronBack, locateOutline, play, pause } from 'ionicons/icons';
import { registerPlugin } from '@capacitor/core';
import * as L from 'leaflet';

interface Coordinates {
  latitude: number;
  longitude: number;
  accuracy: number;
}
interface GeoPlugin {
  getCurrentPosition(options?: object): Promise<{ coords: Coordinates }>;
  watchPosition(
    options: object,
    callback: (position: { coords: Coordinates } | null, error?: Error) => void,
  ): Promise<string>;
  clearWatch(options: { id: string }): Promise<void>;
}
interface MotionPlugin {
  addListener(
    event: 'accel',
    callback: (event: { accelerationIncludingGravity?: { x?: number; y?: number; z?: number } }) => void,
  ): Promise<{ remove: () => Promise<void> }>;
}
const Geolocation = registerPlugin<GeoPlugin>('Geolocation');
const Motion = registerPlugin<MotionPlugin>('Motion');

@Component({
  selector: 'app-mapa',
  templateUrl: './mapa.page.html',
  styleUrls: ['./mapa.page.scss'],
  imports: [IonContent, IonHeader, CommonModule, FormsModule, IonIcon],
})
export class MapaPage implements AfterViewInit, OnDestroy {
  private readonly location = inject(Location);
  private readonly zone = inject(NgZone);
  private map?: L.Map;
  private marker?: L.Marker;
  private watchId?: string;
  private motionListener?: { remove: () => Promise<void> };
  position?: Coordinates;
  error = '';
  tracking = false;
  radius = 500;
  destinationLat = 18.4861;
  destinationLng = -69.9312;
  distance?: number;
  insideFence = false;
  acceleration = { x: 0, y: 0, z: 0 };
  sensorActive = false;

  constructor() {
    addIcons({ chevronBack, locateOutline, play, pause });
  }
  ngAfterViewInit(): void {
    this.map = L.map('mapa-leaflet').setView([18.4861, -69.9312], 13);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(this.map);
    L.circle([this.destinationLat, this.destinationLng], { radius: this.radius, color: '#bd9147', fillOpacity: 0.12 })
      .addTo(this.map)
      .bindPopup('Zona objetivo');
    void this.updatePosition();
  }
  goBack(): void {
    this.location.back();
  }
  async updatePosition(): Promise<void> {
    this.error = '';
    try {
      const result = await Geolocation.getCurrentPosition({ enableHighAccuracy: true, timeout: 15000 });
      this.setPosition(result.coords);
    } catch {
      this.error = 'No se pudo obtener la ubicación. Revisa los permisos y el GPS.';
    }
  }
  async toggleTracking(): Promise<void> {
    if (this.tracking) {
      await this.stopTracking();
      return;
    }
    this.tracking = true;
    try {
      this.watchId = await Geolocation.watchPosition(
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 1000 },
        (p, e) =>
          this.zone.run(() => {
            if (p) this.setPosition(p.coords);
            if (e) this.error = 'Error al seguir la ubicación.';
          }),
      );
    } catch {
      this.tracking = false;
      this.error = 'No se pudo iniciar el seguimiento.';
    }
  }
  private async stopTracking(): Promise<void> {
    if (this.watchId) await Geolocation.clearWatch({ id: this.watchId });
    this.watchId = undefined;
    this.tracking = false;
  }
  private setPosition(pos: Coordinates): void {
    this.position = pos;
    if (this.marker) this.marker.setLatLng([pos.latitude, pos.longitude]);
    else this.marker = L.marker([pos.latitude, pos.longitude]).addTo(this.map!).bindPopup('Tu ubicación');
    this.distance = this.haversine(pos.latitude, pos.longitude, this.destinationLat, this.destinationLng);
    this.insideFence = this.distance <= this.radius;
    this.map?.panTo([pos.latitude, pos.longitude]);
  }
  private haversine(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const rad = (n: number) => (n * Math.PI) / 180;
    const a =
      Math.sin(rad(lat2 - lat1) / 2) ** 2 +
      Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(rad(lon2 - lon1) / 2) ** 2;
    return 6371000 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }
  async toggleSensor(): Promise<void> {
    if (this.motionListener) {
      await this.motionListener.remove();
      this.motionListener = undefined;
      this.sensorActive = false;
      return;
    }
    try {
      const motion = Motion as MotionPlugin & { requestPermission?: () => Promise<{ granted: boolean }> };
      if (motion.requestPermission && !(await motion.requestPermission()).granted) throw new Error('permission');
      this.motionListener = await Motion.addListener('accel', (e) =>
        this.zone.run(() => {
          const acceleration = e.accelerationIncludingGravity;
          if (acceleration) {
            this.acceleration = {
              x: acceleration.x ?? this.acceleration.x,
              y: acceleration.y ?? this.acceleration.y,
              z: acceleration.z ?? this.acceleration.z,
            };
          }
        }),
      );
      this.sensorActive = true;
    } catch {
      this.error = 'Sensor no disponible o permiso denegado en este dispositivo.';
    }
  }
  ngOnDestroy(): void {
    if (this.watchId) void Geolocation.clearWatch({ id: this.watchId });
    if (this.motionListener) void this.motionListener.remove();
    this.map?.remove();
  }
}
