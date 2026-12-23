import { BEZIER_SOLVER_EPSILON, BEZIER_SOLVER_ITERATIONS } from '../../constants';

/** Evaluates a 1D cubic Bezier curve with fixed endpoints `0` and `1` at parameter `u`. */
function sampleCubicBezier(p1: number, p2: number, u: number): number {
	const inv = 1 - u;

	return 3 * inv * inv * u * p1 + 3 * inv * u * u * p2 + u * u * u;
}

/** Creates an easing function matching CSS `cubic-bezier(x1, y1, x2, y2)`. */
export function createCubicBezierEasing(
	x1: number,
	y1: number,
	x2: number,
	y2: number
): (progress: number) => number {
	return (progress: number) => {
		if (progress <= 0 || progress >= 1) return progress;

		let low = 0;
		let high = 1;
		let u = progress;

		for (let i = 0; i < BEZIER_SOLVER_ITERATIONS; i += 1) {
			const currentX = sampleCubicBezier(x1, x2, u);

			if (Math.abs(currentX - progress) < BEZIER_SOLVER_EPSILON) break;

			if (currentX < progress) {
				low = u;
			} else {
				high = u;
			}

			u = (low + high) / 2;
		}

		return sampleCubicBezier(y1, y2, u);
	};
}
