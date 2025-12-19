import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class StatusFilterInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((data) => {
        // Cas d'une liste de posts
        if (data && data.posts && Array.isArray(data.posts)) {
          return {
            posts: data.posts.map((post) => this.filterPost(post)),
            total: data.total,
          };
        }

        // Cas d'un tableau de posts
        if (Array.isArray(data)) {
          return data.map((post) => this.filterPost(post));
        }

        // Cas d'un seul objet post
        if (data && data._id) {
          return this.filterPost(data);
        }

        return data;
      }),
    );
  }

  private filterPost(post: any): any {
    // Convertir le document Mongoose en objet simple
    const postObj = post.toJSON ? post.toJSON() : post;
    
    // Si status = false, retourner seulement le titre
    if (postObj.status === false) {
      return {
        _id: postObj._id,
        id: postObj.id,
        title: postObj.title,
      };
    }

    // Si status = true, retourner l'objet complet
    return postObj;
  }
}
