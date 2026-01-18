import { Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ScrapeButtonProps {
    isLoading: boolean
    disabled?: boolean
}

export function ScrapeButton({ isLoading, disabled = false }: ScrapeButtonProps) {
    return (
        <Button
            type="submit"
            disabled={isLoading || disabled}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 rounded-xl transition-all duration-200 ease-out focus:outline-none hover:scale-105 hover:shadow-lg hover:shadow-black/10 dark:hover:shadow-white/10 active:scale-95 disabled:hover:scale-100 disabled:hover:shadow-none cursor-pointer disabled:cursor-not-allowed"
        >
            {isLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
                'Scrape'
            )}
        </Button>
    )
}
