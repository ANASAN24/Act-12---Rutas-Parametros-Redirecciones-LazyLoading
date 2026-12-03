import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';

@Component({
  selector: 'app-materiales',
  standalone: true,
  imports: [RouterLink, AsyncPipe],
  templateUrl: './materiales.html',
  styleUrl: './materiales.css'
})
export class Materiales {
  private route = inject(ActivatedRoute);

  readonly orden$ = this.route.queryParamMap.pipe(
    map(params => params.get('orden') ?? 'asc')
  );

  readonly tipo$ = this.route.queryParamMap.pipe(
    map(params => params.get('tipo') ?? 'No especificado')
  );
}