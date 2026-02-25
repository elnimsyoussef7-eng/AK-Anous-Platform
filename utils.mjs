/** Simplistic Adaptive Algorithm */
export function determineModuleTwo(percentage) {
    const threshold = 60;
    if (percentage >= threshold) {
        return 'M2H'; // Hard Module 2
    } else {
        return 'M2E'; // Easy Module 2
    }
}
