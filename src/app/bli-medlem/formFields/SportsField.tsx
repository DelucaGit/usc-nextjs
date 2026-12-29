import { RadioGroup, RadioGroupItem } from '@/components/shadcn/radio-group';
import { FormField, FormItem, FormLabel, FormControl, FormMessage, FormDescription } from '@/components/shadcn/form';
import { UseFormReturn } from 'react-hook-form';
import { z } from 'zod';
import { formSchema } from '../schema/formSchema';
import { sportGroups } from '@/constants/sports';

type SportsFieldProps = {
  form: UseFormReturn<z.infer<typeof formSchema>>;
};

function SportsField({ form }: SportsFieldProps) {
  return (
    <FormField
      name="sport"
      control={form.control}
      render={({ field }) => (
        <FormItem>
          <FormLabel className="text-md">Vilken träningsgrupp vill du börja i? *</FormLabel>
          <FormDescription>
            Våra träningsgrupper är uppdelade: vissa är för alla, några för tjejer och kvinnor och andra för
            killar och män.
          </FormDescription>
          <FormControl>
            <RadioGroup value={field.value ?? ''} onValueChange={field.onChange} className="flex flex-col gap-6">
              {sportGroups.map((group) => (
                <fieldset key={group.heading} className="flex flex-col gap-4">
                  <legend className="mb-4 text-sm font-semibold text-muted-foreground">{group.heading}</legend>
                  {group.sports.map((sport) => (
                    <FormItem key={sport} className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value={sport} />
                      </FormControl>
                      <FormLabel className="font-normal">{sport}</FormLabel>
                    </FormItem>
                  ))}
                </fieldset>
              ))}
            </RadioGroup>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

export default SportsField;
